package com.familytracker.service;

import com.familytracker.entity.GeofenceZone;
import com.familytracker.exception.ResourceNotFoundException;
import com.familytracker.repository.GeofenceZoneRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class GeofenceZoneService {

    private final GeofenceZoneRepository geofenceZoneRepository;

    // ========== Opérations CRUD de base ==========

    @Transactional
    public GeofenceZone createZone(GeofenceZone zone) {
        log.info("Création d'une nouvelle zone géofence: {} pour l'utilisateur: {}", 
                zone.getName(), zone.getUserId());
        
        if (geofenceZoneRepository.existsByUserIdAndName(zone.getUserId(), zone.getName())) {
            throw new IllegalArgumentException(
                String.format("Une zone nommée '%s' existe déjà pour cet utilisateur", zone.getName()));
        }
        
        validateCoordinates(zone.getLatitude(), zone.getLongitude());
        validateRadius(zone.getRadiusMeters());
        
        if (zone.getParent() != null && zone.getParent().getId() != null) {
            validateParentZone(zone.getParent().getId(), zone.getUserId());
        }
        
        return geofenceZoneRepository.save(zone);
    }

    public GeofenceZone getZoneById(UUID id) {
        log.debug("Recherche de la zone géofence avec l'ID: {}", id);
        return geofenceZoneRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Zone géofence non trouvée avec l'ID: " + id));
    }

    public GeofenceZone getZoneByUserIdAndName(String userId, String name) {
        log.debug("Recherche de la zone: {} pour l'utilisateur: {}", name, userId);
        return geofenceZoneRepository.findByUserIdAndName(userId, name)
                .orElseThrow(() -> new ResourceNotFoundException(
                        String.format("Zone nommée '%s' non trouvée pour l'utilisateur: %s", name, userId)));
    }

    @Transactional
    public GeofenceZone updateZone(UUID id, GeofenceZone updatedZone) {
        log.info("Mise à jour de la zone géofence avec l'ID: {}", id);
        
        GeofenceZone existingZone = getZoneById(id);
        
        if (updatedZone.getName() != null && !updatedZone.getName().equals(existingZone.getName())) {
            if (geofenceZoneRepository.existsByUserIdAndName(existingZone.getUserId(), updatedZone.getName())) {
                throw new IllegalArgumentException(
                    String.format("Une zone nommée '%s' existe déjà pour cet utilisateur", updatedZone.getName()));
            }
            existingZone.setName(updatedZone.getName());
        }
        
        if (updatedZone.getLatitude() != null && updatedZone.getLongitude() != null) {
            validateCoordinates(updatedZone.getLatitude(), updatedZone.getLongitude());
            existingZone.setLatitude(updatedZone.getLatitude());
            existingZone.setLongitude(updatedZone.getLongitude());
        }
        
        if (updatedZone.getRadiusMeters() != null) {
            validateRadius(updatedZone.getRadiusMeters());
            existingZone.setRadiusMeters(updatedZone.getRadiusMeters());
        }
        
        if (updatedZone.getParent() != null && updatedZone.getParent().getId() != null) {
            if (updatedZone.getParent().getId().equals(id)) {
                throw new IllegalArgumentException("Une zone ne peut pas être son propre parent");
            }
            validateParentZone(updatedZone.getParent().getId(), existingZone.getUserId());
            existingZone.setParent(updatedZone.getParent());
        }
        
        return geofenceZoneRepository.save(existingZone);
    }

    @Transactional
    public void deleteZone(UUID id) {
        log.info("Suppression de la zone géofence avec l'ID: {}", id);
        GeofenceZone zone = getZoneById(id);
        
        List<GeofenceZone> children = geofenceZoneRepository.findByParentId(id);
        if (!children.isEmpty()) {
            throw new IllegalStateException(
                String.format("Impossible de supprimer la zone '%s' car elle a %d zone(s) enfant(s)", 
                zone.getName(), children.size()));
        }
        
        geofenceZoneRepository.delete(zone);
    }

    @Transactional
    public void deleteAllZonesByUserId(String userId) {
        log.info("Suppression de toutes les zones de l'utilisateur: {}", userId);
        geofenceZoneRepository.deleteByUserId(userId);
    }

    // ========== Recherches ==========

    public List<GeofenceZone> getZonesByUserId(String userId) {
        log.debug("Recherche des zones de l'utilisateur: {}", userId);
        return geofenceZoneRepository.findByUserId(userId);
    }

    public Page<GeofenceZone> getZonesByUserId(String userId, Pageable pageable) {
        log.debug("Recherche paginée des zones de l'utilisateur: {}", userId);
        return geofenceZoneRepository.findByUserId(userId, pageable);
    }

    public long countZonesByUserId(String userId) {
        return geofenceZoneRepository.countByUserId(userId);
    }

    public List<GeofenceZone> searchZonesByName(String userId, String keyword) {
        log.debug("Recherche des zones contenant '{}' pour l'utilisateur: {}", keyword, userId);
        return geofenceZoneRepository.findByUserIdAndNameContainingIgnoreCase(userId, keyword);
    }

    public List<GeofenceZone> getZonesOrderedByName(String userId) {
        return geofenceZoneRepository.findByUserIdOrderByNameAsc(userId);
    }

    // ========== Gestion hiérarchique ==========

    public List<GeofenceZone> getRootZones(String userId) {
        log.debug("Recherche des zones racine pour l'utilisateur: {}", userId);
        return geofenceZoneRepository.findByUserIdAndParentIsNull(userId);
    }

    public List<GeofenceZone> getChildZones(UUID parentId) {
        log.debug("Recherche des zones enfants du parent: {}", parentId);
        return geofenceZoneRepository.findByParentId(parentId);
    }

    public List<GeofenceZone> getZonesWithHierarchy(String userId) {
        log.debug("Récupération des zones avec hiérarchie pour l'utilisateur: {}", userId);
        return geofenceZoneRepository.findZonesWithHierarchy(userId);
    }

    public Map<GeofenceZone, List<GeofenceZone>> getZoneTree(String userId) {
        log.debug("Construction de l'arbre des zones pour l'utilisateur: {}", userId);
        
        List<GeofenceZone> allZones = geofenceZoneRepository.findZonesWithHierarchy(userId);
        List<GeofenceZone> rootZones = allZones.stream()
                .filter(zone -> zone.getParent() == null)
                .toList();
        
        Map<GeofenceZone, List<GeofenceZone>> tree = new HashMap<>();
        for (GeofenceZone root : rootZones) {
            List<GeofenceZone> children = allZones.stream()
                    .filter(zone -> zone.getParent() != null && 
                                   zone.getParent().getId().equals(root.getId()))
                    .toList();
            tree.put(root, children);
        }
        
        return tree;
    }

    // ========== Recherches géographiques ==========

    public List<GeofenceZone> findZonesContainingPoint(String userId, BigDecimal latitude, BigDecimal longitude) {
        log.debug("Recherche des zones contenant le point ({}, {}) pour l'utilisateur: {}", 
                latitude, longitude, userId);
        validateCoordinates(latitude, longitude);
        return geofenceZoneRepository.findZonesContainingPoint(userId, latitude, longitude);
    }

    public List<GeofenceZone> findZonesWithinRadius(String userId, BigDecimal latitude, 
                                                     BigDecimal longitude, double radiusMeters) {
        log.debug("Recherche des zones dans un rayon de {}m autour de ({}, {})", 
                radiusMeters, latitude, longitude);
        validateCoordinates(latitude, longitude);
        return geofenceZoneRepository.findZonesWithinRadius(userId, latitude, longitude, radiusMeters);
    }

    public List<ZoneWithDistance> findZonesOrderedByDistance(String userId, BigDecimal latitude, BigDecimal longitude) {
        log.debug("Recherche des zones par ordre de proximité pour l'utilisateur: {}", userId);
        validateCoordinates(latitude, longitude);
        
        List<Object[]> results = geofenceZoneRepository.findZonesOrderedByDistance(userId, latitude, longitude);
        
        return results.stream()
                .map(result -> new ZoneWithDistance(
                        (GeofenceZone) result[0],
                        (Double) result[1]))
                .collect(Collectors.toList());
    }

    public List<GeofenceZone> findZonesInBoundingBox(String userId, 
                                                      BigDecimal minLat, BigDecimal maxLat,
                                                      BigDecimal minLon, BigDecimal maxLon) {
        log.debug("Recherche des zones dans la bounding box pour l'utilisateur: {}", userId);
        return geofenceZoneRepository.findZonesInBoundingBox(userId, minLat, maxLat, minLon, maxLon);
    }

    // ========== Gestion du rayon ==========

    @Transactional
    public int updateAllZonesRadius(String userId, Integer oldRadius, Integer newRadius) {
        log.info("Mise à jour du rayon de {}m à {}m pour toutes les zones de l'utilisateur: {}", 
                oldRadius, newRadius, userId);
        validateRadius(newRadius);
        return geofenceZoneRepository.updateRadiusByUserId(userId, oldRadius, newRadius);
    }

    public List<GeofenceZone> getZonesByRadius(String userId, Integer radiusMeters) {
        return geofenceZoneRepository.findByUserIdAndRadiusMeters(userId, radiusMeters);
    }

    public List<GeofenceZone> getZonesWithMinRadius(String userId, Integer minRadius) {
        return geofenceZoneRepository.findByUserIdAndRadiusMetersGreaterThanEqual(userId, minRadius);
    }

    // ========== Statistiques et rapports ==========

    public List<ZoneWithLocationCount> getZonesWithLocationStats(String userId) {
        log.debug("Récupération des statistiques de localisations pour l'utilisateur: {}", userId);
        
        List<Object[]> results = geofenceZoneRepository.findZonesWithLocationCount(userId);
        
        return results.stream()
                .map(result -> new ZoneWithLocationCount(
                        (GeofenceZone) result[0],
                        ((Number) result[1]).longValue()))
                .collect(Collectors.toList());
    }

    public List<ZoneNameId> getZoneNamesAndIds(String userId) {
        log.debug("Récupération des noms et IDs des zones pour l'utilisateur: {}", userId);
        
        List<Object[]> results = geofenceZoneRepository.findZoneNamesAndIds(userId);
        
        return results.stream()
                .map(result -> new ZoneNameId(
                        (UUID) result[0],
                        (String) result[1]))
                .collect(Collectors.toList());
    }

    public long countRootZones(String userId) {
        return geofenceZoneRepository.countRootZones(userId);
    }

    public List<GeofenceZone> getZonesWithoutLocations(String userId) {
        return geofenceZoneRepository.findZonesWithoutLocations(userId);
    }

    public ZoneStatistics getZoneStatistics(String userId) {
        long totalZones = geofenceZoneRepository.countByUserId(userId);
        long rootZones = geofenceZoneRepository.countRootZones(userId);
        long zonesWithoutLocations = geofenceZoneRepository.findZonesWithoutLocations(userId).size();
        
        List<GeofenceZone> zones = geofenceZoneRepository.findByUserId(userId);
        double avgRadius = zones.stream()
                .mapToInt(GeofenceZone::getRadiusMeters)
                .average()
                .orElse(0.0);
        
        return ZoneStatistics.builder()
                .totalZones(totalZones)
                .rootZones(rootZones)
                .childZones(totalZones - rootZones)
                .zonesWithoutLocations(zonesWithoutLocations)
                .averageRadiusMeters(avgRadius)
                .build();
    }

    // ========== Validation et détection de chevauchement ==========

    public boolean isPointInZone(UUID zoneId, BigDecimal latitude, BigDecimal longitude) {
        GeofenceZone zone = getZoneById(zoneId);
        return isPointInZone(zone, latitude, longitude);
    }

    public boolean isPointInZone(GeofenceZone zone, BigDecimal latitude, BigDecimal longitude) {
        double distance = calculateDistance(
                latitude.doubleValue(),
                longitude.doubleValue(),
                zone.getLatitude().doubleValue(),
                zone.getLongitude().doubleValue()
        );
        return distance <= zone.getRadiusMeters();
    }

    public List<GeofenceZone> findOverlappingZones(UUID zoneId) {
        GeofenceZone zone = getZoneById(zoneId);
        
        BigDecimal delta = BigDecimal.valueOf(zone.getRadiusMeters() / 111320.0);
        BigDecimal minLat = zone.getLatitude().subtract(delta);
        BigDecimal maxLat = zone.getLatitude().add(delta);
        BigDecimal minLon = zone.getLongitude().subtract(delta);
        BigDecimal maxLon = zone.getLongitude().add(delta);
        
        List<GeofenceZone> potentialOverlaps = geofenceZoneRepository.findOverlappingZones(
                zone.getUserId(), zoneId, minLat, maxLat, minLon, maxLon);
        
        return potentialOverlaps.stream()
                .filter(other -> zonesOverlap(zone, other))
                .collect(Collectors.toList());
    }

    private boolean zonesOverlap(GeofenceZone zone1, GeofenceZone zone2) {
        double distance = calculateDistance(
                zone1.getLatitude().doubleValue(),
                zone1.getLongitude().doubleValue(),
                zone2.getLatitude().doubleValue(),
                zone2.getLongitude().doubleValue()
        );
        return distance < (zone1.getRadiusMeters() + zone2.getRadiusMeters());
    }

    // ========== Méthodes utilitaires privées ==========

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
            throw new IllegalArgumentException("Les coordonnées latitude et longitude sont obligatoires");
        }
        
        double lat = latitude.doubleValue();
        double lon = longitude.doubleValue();
        
        if (lat < -90 || lat > 90) {
            throw new IllegalArgumentException("La latitude doit être comprise entre -90 et 90");
        }
        if (lon < -180 || lon > 180) {
            throw new IllegalArgumentException("La longitude doit être comprise entre -180 et 180");
        }
    }

    private void validateRadius(Integer radius) {
        if (radius == null) {
            throw new IllegalArgumentException("Le rayon est obligatoire");
        }
        if (radius < 1) {
            throw new IllegalArgumentException("Le rayon doit être au minimum de 1 mètre");
        }
        if (radius > 50000) {
            throw new IllegalArgumentException("Le rayon ne peut pas dépasser 50 kilomètres");
        }
    }

    private void validateParentZone(UUID parentId, String userId) {
        GeofenceZone parent = getZoneById(parentId);
        if (!parent.getUserId().equals(userId)) {
            throw new IllegalArgumentException("La zone parente n'appartient pas au même utilisateur");
        }
    }

    // ========== Classes DTO internes ==========

    @lombok.Value
    public static class ZoneWithDistance {
        GeofenceZone zone;
        double distanceMeters;
    }

    @lombok.Value
    public static class ZoneWithLocationCount {
        GeofenceZone zone;
        long locationCount;
    }

    @lombok.Value
    public static class ZoneNameId {
        UUID id;
        String name;
    }

    @lombok.Builder
    @lombok.Getter
    public static class ZoneStatistics {
        private final long totalZones;
        private final long rootZones;
        private final long childZones;
        private final long zonesWithoutLocations;
        private final double averageRadiusMeters;
        
        public double getAverageRadiusKm() {
            return averageRadiusMeters / 1000.0;
        }
    }
}