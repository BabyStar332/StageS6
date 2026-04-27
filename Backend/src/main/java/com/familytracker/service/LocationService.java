package com.familytracker.service;

import com.familytracker.entity.Device;
import com.familytracker.entity.GeofenceZone;
import com.familytracker.entity.Location;
import com.familytracker.exception.ResourceNotFoundException;
import com.familytracker.repository.LocationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Duration;
import java.time.OffsetDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class LocationService {

    private final LocationRepository locationRepository;
    private final DeviceService deviceService;
    private final GeofenceZoneService geofenceZoneService;

    // ========== Opérations CRUD de base ==========

    @Transactional
    public Location createLocation(Location location) {
        log.info("Création d'une nouvelle localisation pour l'appareil ID: {}", 
                location.getDevice() != null ? location.getDevice().getId() : "null");
        
        validateCoordinates(location.getLatitude(), location.getLongitude());
        
        if (location.getDevice() == null || location.getDevice().getId() == null) {
            throw new IllegalArgumentException("L'appareil est obligatoire");
        }
        
        Device device = deviceService.getDeviceById(location.getDevice().getId());
        location.setDevice(device);
        
        if (location.getTimestamp() == null) {
            location.setTimestamp(OffsetDateTime.now());
        }

        autoAssignGeofenceZone(location);
        
        return locationRepository.save(location);
    }

    @Transactional
    public Location recordLocation(UUID deviceId, BigDecimal latitude, BigDecimal longitude) {
        log.info("Enregistrement d'une localisation pour l'appareil ID: {} à ({}, {})", 
                deviceId, latitude, longitude);
        
        Device device = deviceService.getDeviceById(deviceId);
        Location location = new Location(latitude, longitude, device);
        
        return createLocation(location);
    }

    @Transactional
    public List<Location> recordLocationsBatch(List<Location> locations) {
        log.info("Enregistrement batch de {} localisations", locations.size());
        
        List<Location> savedLocations = new ArrayList<>();
        for (Location location : locations) {
            try {
                savedLocations.add(createLocation(location));
            } catch (Exception e) {
                log.error("Erreur lors de l'enregistrement d'une localisation: {}", e.getMessage());
            }
        }
        
        log.info("{} localisations enregistrées avec succès sur {}", savedLocations.size(), locations.size());
        return savedLocations;
    }

    public Location getLocationById(UUID id) {
        log.debug("Recherche de la localisation avec l'ID: {}", id);
        return locationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Localisation non trouvée avec l'ID: " + id));
    }

    @Transactional
    public Location updateLocation(UUID id, Location updatedLocation) {
        log.info("Mise à jour de la localisation avec l'ID: {}", id);
        
        Location existingLocation = getLocationById(id);
        
        if (updatedLocation.getLatitude() != null && updatedLocation.getLongitude() != null) {
            validateCoordinates(updatedLocation.getLatitude(), updatedLocation.getLongitude());
            existingLocation.setLatitude(updatedLocation.getLatitude());
            existingLocation.setLongitude(updatedLocation.getLongitude());
        }
        
        if (updatedLocation.getTimestamp() != null) {
            existingLocation.setTimestamp(updatedLocation.getTimestamp());
        }
        
        if (updatedLocation.getGeofenceZone() != null) {
            existingLocation.setGeofenceZone(updatedLocation.getGeofenceZone());
        }
        
        return locationRepository.save(existingLocation);
    }

    @Transactional
    public void deleteLocation(UUID id) {
        log.info("Suppression de la localisation avec l'ID: {}", id);
        Location location = getLocationById(id);
        locationRepository.delete(location);
    }

    @Transactional
    public void deleteAllLocationsByDeviceId(UUID deviceId) {
        log.info("Suppression de toutes les localisations de l'appareil ID: {}", deviceId);
        locationRepository.deleteByDeviceId(deviceId);
    }

    // ========== Recherches par appareil ==========

    public List<Location> getLocationsByDeviceId(UUID deviceId) {
        log.debug("Recherche des localisations de l'appareil ID: {}", deviceId);
        return locationRepository.findByDeviceId(deviceId);
    }

    public Page<Location> getLocationsByDeviceId(UUID deviceId, Pageable pageable) {
        log.debug("Recherche paginée des localisations de l'appareil ID: {}", deviceId);
        return locationRepository.findByDeviceId(deviceId, pageable);
    }

    public List<Location> getLocationsByDeviceIdAndPeriod(UUID deviceId, OffsetDateTime start, OffsetDateTime end) {
        log.debug("Recherche des localisations de l'appareil {} entre {} et {}", deviceId, start, end);
        validateDateRange(start, end);
        return locationRepository.findByDeviceIdAndTimestampBetween(deviceId, start, end);
    }

    public Optional<Location> getLastLocation(UUID deviceId) {
        log.debug("Recherche de la dernière localisation de l'appareil ID: {}", deviceId);
        return locationRepository.findFirstByDeviceIdOrderByTimestampDesc(deviceId);
    }

    public Optional<Location> getFirstLocation(UUID deviceId) {
        log.debug("Recherche de la première localisation de l'appareil ID: {}", deviceId);
        return locationRepository.findFirstByDeviceIdOrderByTimestampAsc(deviceId);
    }

    public long countLocationsByDeviceId(UUID deviceId) {
        return locationRepository.countByDeviceId(deviceId);
    }

    // ========== Recherches par zone géofence ==========

    public List<Location> getLocationsByGeofenceZoneId(UUID zoneId) {
        log.debug("Recherche des localisations de la zone ID: {}", zoneId);
        return locationRepository.findByGeofenceZoneId(zoneId);
    }

    public List<Location> getLocationsByZoneAndPeriod(UUID zoneId, OffsetDateTime start, OffsetDateTime end) {
        log.debug("Recherche des localisations de la zone {} entre {} et {}", zoneId, start, end);
        return locationRepository.findByGeofenceZoneIdAndTimestampBetween(zoneId, start, end);
    }

    public List<Location> getLocationsOutsideAnyZone() {
        return locationRepository.findByGeofenceZoneIsNull();
    }

    public List<Location> getLocationsOutsideAnyZoneByDeviceId(UUID deviceId) {
        return locationRepository.findByDeviceIdAndGeofenceZoneIsNull(deviceId);
    }

    // ========== Recherches temporelles ==========

    public List<Location> getLocationsAfter(OffsetDateTime timestamp) {
        return locationRepository.findByTimestampAfter(timestamp);
    }

    public List<Location> getLocationsBefore(OffsetDateTime timestamp) {
        return locationRepository.findByTimestampBefore(timestamp);
    }

    public List<Location> getLocationsBetween(OffsetDateTime start, OffsetDateTime end) {
        validateDateRange(start, end);
        return locationRepository.findByTimestampBetween(start, end);
    }

    public List<Location> getRecentLocations(int minutes) {
        OffsetDateTime since = OffsetDateTime.now().minusMinutes(minutes);
        return locationRepository.findRecentLocations(since);
    }

    // ========== Recherches géographiques ==========

    public List<Location> findLocationsWithinRadius(BigDecimal latitude, BigDecimal longitude, double radiusMeters) {
        log.debug("Recherche des localisations dans un rayon de {}m autour de ({}, {})", 
                radiusMeters, latitude, longitude);
        validateCoordinates(latitude, longitude);
        return locationRepository.findLocationsWithinRadius(latitude, longitude, radiusMeters);
    }

    public List<Location> findLocationsInBoundingBox(BigDecimal minLat, BigDecimal maxLat, 
                                                      BigDecimal minLon, BigDecimal maxLon) {
        return locationRepository.findLocationsInBoundingBox(minLat, maxLat, minLon, maxLon);
    }

    public List<LocationWithDistance> findLocationsOrderedByDistance(UUID deviceId, 
                                                                       BigDecimal latitude, 
                                                                       BigDecimal longitude) {
        log.debug("Recherche des localisations par ordre de proximité pour l'appareil: {}", deviceId);
        validateCoordinates(latitude, longitude);
        
        List<Object[]> results = locationRepository.findLocationsOrderedByDistance(deviceId, latitude, longitude);
        
        return results.stream()
                .map(result -> new LocationWithDistance(
                        (Location) result[0],
                        (Double) result[1]))
                .collect(Collectors.toList());
    }

    // ========== Analyses de trajet ==========

    public double calculateTotalDistance(UUID deviceId, OffsetDateTime start, OffsetDateTime end) {
        log.debug("Calcul de la distance totale pour l'appareil {} entre {} et {}", deviceId, start, end);
        validateDateRange(start, end);
        
        Double distance = locationRepository.calculateTotalDistance(deviceId.toString(), start, end);
        return distance != null ? distance : 0.0;
    }

    public double calculateTotalDistanceKm(UUID deviceId, OffsetDateTime start, OffsetDateTime end) {
        return calculateTotalDistance(deviceId, start, end) / 1000.0;
    }

    public List<SpeedSegment> calculateSpeeds(UUID deviceId) {
        log.debug("Calcul des vitesses pour l'appareil: {}", deviceId);
        
        List<Object[]> results = locationRepository.calculateSpeedsBetweenConsecutivePoints(deviceId);
        
        return results.stream()
                .map(result -> SpeedSegment.builder()
                        .fromLocation((Location) result[0])
                        .toLocation((Location) result[1])
                        .speedMps((Double) result[2])
                        .build())
                .collect(Collectors.toList());
    }

    public double calculateAverageSpeed(UUID deviceId, OffsetDateTime start, OffsetDateTime end) {
        double distance = calculateTotalDistance(deviceId, start, end);
        long durationSeconds = Duration.between(start, end).getSeconds();
        
        if (durationSeconds == 0) {
            return 0.0;
        }
        
        return distance / durationSeconds; // m/s
    }

    public double calculateAverageSpeedKmh(UUID deviceId, OffsetDateTime start, OffsetDateTime end) {
        return calculateAverageSpeed(deviceId, start, end) * 3.6;
    }

    public List<HourlyStats> getHourlyLocationStats(UUID deviceId, OffsetDateTime start, OffsetDateTime end) {
        log.debug("Statistiques horaires pour l'appareil: {}", deviceId);
        
        List<Object[]> results = locationRepository.getHourlyLocationStats(deviceId, start, end);
        
        return results.stream()
                .map(result -> HourlyStats.builder()
                        .hour((java.sql.Timestamp) result[0])
                        .pointCount(((Number) result[1]).longValue())
                        .firstPoint((OffsetDateTime) result[2])
                        .lastPoint((OffsetDateTime) result[3])
                        .build())
                .collect(Collectors.toList());
    }

    // ========== Détection d'immobilité ==========

    public List<Location> findStationaryPeriods(UUID deviceId, BigDecimal tolerance, int durationMinutes) {
        log.debug("Recherche des périodes d'immobilité pour l'appareil: {}", deviceId);
        return locationRepository.findStationaryLocations(deviceId, tolerance, durationMinutes);
    }

    public boolean isDeviceStationary(UUID deviceId, int minutesThreshold) {
        Optional<Location> lastLocation = getLastLocation(deviceId);
        if (lastLocation.isEmpty()) {
            return false;
        }
        
        OffsetDateTime threshold = OffsetDateTime.now().minusMinutes(minutesThreshold);
        List<Location> recentLocations = locationRepository.findByDeviceIdAndTimestampBetween(
                deviceId, threshold, OffsetDateTime.now());
        
        if (recentLocations.size() < 2) {
            return false;
        }
        
        Location first = recentLocations.get(0);
        return recentLocations.stream()
                .allMatch(loc -> calculateDistance(loc, first) < 10);
    }

    // ========== Analyses de zones ==========

    public List<Device> findDevicesInZone(UUID zoneId) {
        log.debug("Recherche des appareils dans la zone ID: {}", zoneId);
        return locationRepository.findDevicesInZone(zoneId);
    }

    // CORRECTION: Version corrigée de calculateTimeSpentInZones
    public List<ZoneTimeSpent> calculateTimeSpentInZones(UUID deviceId) {
        log.debug("Calcul du temps passé dans les zones pour l'appareil: {}", deviceId);
        
        List<Object[]> results = locationRepository.calculateTimeSpentInZones(deviceId);
        
        if (results == null || results.isEmpty()) {
            return Collections.emptyList();
        }
        
        List<ZoneTimeSpent> timeSpentList = new ArrayList<>();
        
        for (Object[] result : results) {
            try {
                // Convertir le résultat JSON en objet
                @SuppressWarnings("unchecked")
                Map<String, Object> jsonResult = (Map<String, Object>) result[0];
                
                // Récupérer les valeurs du JSON
                UUID zoneId = UUID.fromString((String) jsonResult.get("geofenceZoneId"));
                String zoneName = (String) jsonResult.get("geofenceZoneName");
                String zoneUserId = (String) jsonResult.get("geofenceZoneUserId");
                OffsetDateTime entryTime = OffsetDateTime.parse((String) jsonResult.get("entryTime"));
                OffsetDateTime exitTime = OffsetDateTime.parse((String) jsonResult.get("exitTime"));
                Long durationSeconds = ((Number) jsonResult.get("durationSeconds")).longValue();
                
                // Créer un objet GeofenceZone simplifié
                GeofenceZone zone = new GeofenceZone();
                zone.setId(zoneId);
                zone.setName(zoneName);
                zone.setUserId(zoneUserId);
                
                ZoneTimeSpent zoneTimeSpent = ZoneTimeSpent.builder()
                        .geofenceZone(zone)
                        .entryTime(entryTime)
                        .exitTime(exitTime)
                        .durationSeconds(durationSeconds)
                        .build();
                
                timeSpentList.add(zoneTimeSpent);
            } catch (Exception e) {
                log.error("Erreur lors du parsing du résultat: {}", e.getMessage());
            }
        }
        
        return timeSpentList;
    }

    public List<ZoneTransition> detectZoneTransitions(UUID deviceId, OffsetDateTime start, OffsetDateTime end) {
        log.debug("Détection des transitions de zones pour l'appareil: {}", deviceId);
        
        List<Location> locations = getLocationsByDeviceIdAndPeriod(deviceId, start, end);
        List<ZoneTransition> transitions = new ArrayList<>();
        
        GeofenceZone currentZone = null;
        
        for (Location location : locations) {
            GeofenceZone newZone = location.getGeofenceZone();
            
            if (currentZone == null && newZone != null) {
                transitions.add(ZoneTransition.builder()
                        .type(TransitionType.ENTRY)
                        .zone(newZone)
                        .timestamp(location.getTimestamp())
                        .location(location)
                        .build());
            } else if (currentZone != null && newZone == null) {
                transitions.add(ZoneTransition.builder()
                        .type(TransitionType.EXIT)
                        .zone(currentZone)
                        .timestamp(location.getTimestamp())
                        .location(location)
                        .build());
            } else if (currentZone != null && newZone != null && !currentZone.getId().equals(newZone.getId())) {
                transitions.add(ZoneTransition.builder()
                        .type(TransitionType.EXIT)
                        .zone(currentZone)
                        .timestamp(location.getTimestamp())
                        .location(location)
                        .build());
                transitions.add(ZoneTransition.builder()
                        .type(TransitionType.ENTRY)
                        .zone(newZone)
                        .timestamp(location.getTimestamp())
                        .location(location)
                        .build());
            }
            
            currentZone = newZone;
        }
        
        return transitions;
    }

    // ========== Statistiques globales ==========

    public Map<UUID, Location> getLatestLocationPerDevice() {
        log.debug("Récupération de la dernière localisation par appareil");
        
        List<Object[]> results = locationRepository.getLatestLocationPerDevice();
        Map<UUID, Location> latestLocations = new HashMap<>();
        
        for (Object[] result : results) {
            UUID deviceId = (UUID) result[0];
            BigDecimal latitude = (BigDecimal) result[1];
            BigDecimal longitude = (BigDecimal) result[2];
            OffsetDateTime timestamp = (OffsetDateTime) result[3];
            
            Location location = Location.builder()
                    .latitude(latitude)
                    .longitude(longitude)
                    .timestamp(timestamp)
                    .build();
            
            latestLocations.put(deviceId, location);
        }
        
        return latestLocations;
    }

    @Transactional
    public int cleanupOldLocations(int retentionDays) {
        log.info("Nettoyage des localisations plus anciennes que {} jours", retentionDays);
        OffsetDateTime cutoffDate = OffsetDateTime.now().minusDays(retentionDays);
        List<Location> oldLocations = locationRepository.findByTimestampBefore(cutoffDate);
        locationRepository.deleteByTimestampBefore(cutoffDate);
        return oldLocations.size();
    }

    @Transactional
    public int deleteDuplicateLocations(int thresholdSeconds) {
        log.info("Suppression des doublons de localisations (seuil: {} secondes)", thresholdSeconds);
        return locationRepository.deleteDuplicateLocations(thresholdSeconds);
    }

    public List<Map<String, Object>> exportLocations(UUID deviceId, OffsetDateTime start, OffsetDateTime end) {
        log.debug("Export des localisations pour l'appareil: {}", deviceId);
        
        @SuppressWarnings("unchecked")
        List<Map<String, Object>> results = (List<Map<String, Object>>) 
                (Object) locationRepository.exportLocationsAsJson(deviceId, start, end);
        
        return results;
    }

    // ========== Méthodes utilitaires privées ==========

    private void autoAssignGeofenceZone(Location location) {
        List<GeofenceZone> zones = geofenceZoneService.findZonesContainingPoint(
                location.getDevice().getUserId(),
                location.getLatitude(),
                location.getLongitude()
        );
        
        if (!zones.isEmpty()) {
            location.setGeofenceZone(zones.stream()
                    .min(Comparator.comparing(GeofenceZone::getRadiusMeters))
                    .orElse(zones.get(0)));
            log.debug("Localisation assignée à la zone: {}", location.getGeofenceZone().getName());
        }
    }

    private double calculateDistance(Location loc1, Location loc2) {
        return calculateDistance(
                loc1.getLatitude().doubleValue(),
                loc1.getLongitude().doubleValue(),
                loc2.getLatitude().doubleValue(),
                loc2.getLongitude().doubleValue()
        );
    }

    private double calculateDistance(double lat1, double lon1, double lat2, double lon2) {
        double R = 6371000;
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                   Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2)) *
                   Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    private void validateCoordinates(BigDecimal latitude, BigDecimal longitude) {
        if (latitude == null || longitude == null) {
            throw new IllegalArgumentException("Les coordonnées sont obligatoires");
        }
        
        double lat = latitude.doubleValue();
        double lon = longitude.doubleValue();
        
        if (lat < -90 || lat > 90) {
            throw new IllegalArgumentException("Latitude invalide: " + lat);
        }
        if (lon < -180 || lon > 180) {
            throw new IllegalArgumentException("Longitude invalide: " + lon);
        }
    }

    private void validateDateRange(OffsetDateTime start, OffsetDateTime end) {
        if (start == null || end == null) {
            throw new IllegalArgumentException("Les dates de début et fin sont obligatoires");
        }
        if (start.isAfter(end)) {
            throw new IllegalArgumentException("La date de début doit être antérieure à la date de fin");
        }
    }

    // ========== Classes DTO internes ==========

    @lombok.Value
    public static class LocationWithDistance {
        Location location;
        double distanceMeters;
    }

    @lombok.Builder
    @lombok.Getter
    public static class SpeedSegment {
        private final Location fromLocation;
        private final Location toLocation;
        private final double speedMps;
        
        public double getSpeedKmh() {
            return speedMps * 3.6;
        }
    }

    @lombok.Builder
    @lombok.Getter
    public static class HourlyStats {
        private final java.sql.Timestamp hour;
        private final long pointCount;
        private final OffsetDateTime firstPoint;
        private final OffsetDateTime lastPoint;
    }

    @lombok.Builder
    @lombok.Getter
    public static class ZoneTimeSpent {
        private final GeofenceZone geofenceZone;
        private final OffsetDateTime entryTime;
        private final OffsetDateTime exitTime;
        private final long durationSeconds;
        
        public String getDurationFormatted() {
            long hours = durationSeconds / 3600;
            long minutes = (durationSeconds % 3600) / 60;
            long seconds = durationSeconds % 60;
            return String.format("%02d:%02d:%02d", hours, minutes, seconds);
        }
    }

    @lombok.Builder
    @lombok.Getter
    public static class ZoneTransition {
        private final TransitionType type;
        private final GeofenceZone zone;
        private final OffsetDateTime timestamp;
        private final Location location;
    }

    public enum TransitionType {
        ENTRY, EXIT
    }
}