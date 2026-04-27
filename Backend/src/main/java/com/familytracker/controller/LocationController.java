package com.familytracker.controller;

import com.familytracker.entity.Device;
import com.familytracker.entity.Location;
import com.familytracker.exception.ResourceNotFoundException;
import com.familytracker.service.LocationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/locations")
@RequiredArgsConstructor
@Tag(name = "Location Controller", description = "Gestion des localisations")
public class LocationController {

    private final LocationService locationService;

    // ========== Opérations CRUD de base ==========

    @PostMapping
    @Operation(summary = "Créer une localisation", description = "Enregistre une nouvelle localisation")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Localisation créée avec succès"),
        @ApiResponse(responseCode = "400", description = "Données invalides"),
        @ApiResponse(responseCode = "404", description = "Appareil non trouvé")
    })
    public ResponseEntity<Location> createLocation(@Valid @RequestBody Location location) {
        Location createdLocation = locationService.createLocation(location);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdLocation);
    }

    @PostMapping("/record")
    @Operation(summary = "Enregistrer une localisation pour un appareil", description = "Enregistre une localisation pour un appareil spécifique")
    public ResponseEntity<Location> recordLocation(
            @RequestParam UUID deviceId,
            @RequestParam BigDecimal latitude,
            @RequestParam BigDecimal longitude) {
        Location location = locationService.recordLocation(deviceId, latitude, longitude);
        return ResponseEntity.status(HttpStatus.CREATED).body(location);
    }

    @PostMapping("/batch")
    @Operation(summary = "Enregistrement batch de localisations", description = "Enregistre plusieurs localisations en une seule requête")
    public ResponseEntity<List<Location>> recordLocationsBatch(@RequestBody List<Location> locations) {
        List<Location> savedLocations = locationService.recordLocationsBatch(locations);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedLocations);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Récupérer une localisation par ID", description = "Retourne les détails d'une localisation spécifique")
    public ResponseEntity<Location> getLocationById(@PathVariable UUID id) {
        Location location = locationService.getLocationById(id);
        return ResponseEntity.ok(location);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Mettre à jour une localisation", description = "Met à jour les informations d'une localisation existante")
    public ResponseEntity<Location> updateLocation(@PathVariable UUID id, @Valid @RequestBody Location location) {
        Location updatedLocation = locationService.updateLocation(id, location);
        return ResponseEntity.ok(updatedLocation);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Supprimer une localisation", description = "Supprime une localisation")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public ResponseEntity<Void> deleteLocation(@PathVariable UUID id) {
        locationService.deleteLocation(id);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/device/{deviceId}")
    @Operation(summary = "Supprimer toutes les localisations d'un appareil", description = "Supprime toutes les localisations associées à un appareil")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public ResponseEntity<Void> deleteAllLocationsByDeviceId(@PathVariable UUID deviceId) {
        locationService.deleteAllLocationsByDeviceId(deviceId);
        return ResponseEntity.noContent().build();
    }

    // ========== Recherches par appareil ==========

    @GetMapping("/device/{deviceId}")
    @Operation(summary = "Localisations d'un appareil", description = "Retourne toutes les localisations d'un appareil")
    public ResponseEntity<List<Location>> getLocationsByDeviceId(@PathVariable UUID deviceId) {
        List<Location> locations = locationService.getLocationsByDeviceId(deviceId);
        return ResponseEntity.ok(locations);
    }

    @GetMapping("/device/{deviceId}/paged")
    @Operation(summary = "Localisations d'un appareil avec pagination", description = "Retourne une page de localisations pour un appareil")
    public ResponseEntity<Page<Location>> getLocationsByDeviceId(
            @PathVariable UUID deviceId,
            @PageableDefault(size = 50, sort = "timestamp", direction = Sort.Direction.DESC) Pageable pageable) {
        Page<Location> locations = locationService.getLocationsByDeviceId(deviceId, pageable);
        return ResponseEntity.ok(locations);
    }

    @GetMapping("/device/{deviceId}/period")
    @Operation(summary = "Localisations d'un appareil sur une période", description = "Retourne les localisations d'un appareil entre deux dates")
    public ResponseEntity<List<Location>> getLocationsByDeviceIdAndPeriod(
            @PathVariable UUID deviceId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime end) {
        List<Location> locations = locationService.getLocationsByDeviceIdAndPeriod(deviceId, start, end);
        return ResponseEntity.ok(locations);
    }

    @GetMapping("/device/{deviceId}/last")
    @Operation(summary = "Dernière localisation d'un appareil", description = "Retourne la dernière localisation connue d'un appareil")
    public ResponseEntity<Location> getLastLocation(@PathVariable UUID deviceId) {
        Optional<Location> location = locationService.getLastLocation(deviceId);
        return location.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/device/{deviceId}/first")
    @Operation(summary = "Première localisation d'un appareil", description = "Retourne la première localisation connue d'un appareil")
    public ResponseEntity<Location> getFirstLocation(@PathVariable UUID deviceId) {
        Optional<Location> location = locationService.getFirstLocation(deviceId);
        return location.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/device/{deviceId}/count")
    @Operation(summary = "Compter les localisations d'un appareil", description = "Retourne le nombre total de localisations pour un appareil")
    public ResponseEntity<Long> countLocationsByDeviceId(@PathVariable UUID deviceId) {
        long count = locationService.countLocationsByDeviceId(deviceId);
        return ResponseEntity.ok(count);
    }

    // ========== Recherches par zone géofence ==========

    @GetMapping("/zone/{zoneId}")
    @Operation(summary = "Localisations d'une zone", description = "Retourne toutes les localisations associées à une zone géofence")
    public ResponseEntity<List<Location>> getLocationsByGeofenceZoneId(@PathVariable UUID zoneId) {
        List<Location> locations = locationService.getLocationsByGeofenceZoneId(zoneId);
        return ResponseEntity.ok(locations);
    }

    @GetMapping("/zone/{zoneId}/period")
    @Operation(summary = "Localisations d'une zone sur une période", description = "Retourne les localisations d'une zone entre deux dates")
    public ResponseEntity<List<Location>> getLocationsByZoneAndPeriod(
            @PathVariable UUID zoneId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime end) {
        List<Location> locations = locationService.getLocationsByZoneAndPeriod(zoneId, start, end);
        return ResponseEntity.ok(locations);
    }

    @GetMapping("/outside-zones")
    @Operation(summary = "Localisations hors zone", description = "Retourne toutes les localisations qui ne sont dans aucune zone")
    public ResponseEntity<List<Location>> getLocationsOutsideAnyZone() {
        List<Location> locations = locationService.getLocationsOutsideAnyZone();
        return ResponseEntity.ok(locations);
    }

    @GetMapping("/device/{deviceId}/outside-zones")
    @Operation(summary = "Localisations hors zone d'un appareil", description = "Retourne les localisations d'un appareil qui ne sont dans aucune zone")
    public ResponseEntity<List<Location>> getLocationsOutsideAnyZoneByDeviceId(@PathVariable UUID deviceId) {
        List<Location> locations = locationService.getLocationsOutsideAnyZoneByDeviceId(deviceId);
        return ResponseEntity.ok(locations);
    }

    // ========== Recherches temporelles ==========

    @GetMapping("/after")
    @Operation(summary = "Localisations après une date", description = "Retourne les localisations postérieures à une date donnée")
    public ResponseEntity<List<Location>> getLocationsAfter(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime timestamp) {
        List<Location> locations = locationService.getLocationsAfter(timestamp);
        return ResponseEntity.ok(locations);
    }

    @GetMapping("/before")
    @Operation(summary = "Localisations avant une date", description = "Retourne les localisations antérieures à une date donnée")
    public ResponseEntity<List<Location>> getLocationsBefore(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime timestamp) {
        List<Location> locations = locationService.getLocationsBefore(timestamp);
        return ResponseEntity.ok(locations);
    }

    @GetMapping("/between")
    @Operation(summary = "Localisations entre deux dates", description = "Retourne les localisations entre deux dates")
    public ResponseEntity<List<Location>> getLocationsBetween(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime end) {
        List<Location> locations = locationService.getLocationsBetween(start, end);
        return ResponseEntity.ok(locations);
    }

    @GetMapping("/recent")
    @Operation(summary = "Localisations récentes", description = "Retourne les localisations des dernières X minutes")
    public ResponseEntity<List<Location>> getRecentLocations(@RequestParam(defaultValue = "60") int minutes) {
        List<Location> locations = locationService.getRecentLocations(minutes);
        return ResponseEntity.ok(locations);
    }

    // ========== Recherches géographiques ==========

    @GetMapping("/within-radius")
    @Operation(summary = "Localisations dans un rayon", description = "Trouve les localisations dans un rayon autour d'un point")
    public ResponseEntity<List<Location>> findLocationsWithinRadius(
            @RequestParam BigDecimal latitude,
            @RequestParam BigDecimal longitude,
            @RequestParam double radiusMeters) {
        List<Location> locations = locationService.findLocationsWithinRadius(latitude, longitude, radiusMeters);
        return ResponseEntity.ok(locations);
    }

    @GetMapping("/bounding-box")
    @Operation(summary = "Localisations dans une bounding box", description = "Trouve les localisations dans un rectangle")
    public ResponseEntity<List<Location>> findLocationsInBoundingBox(
            @RequestParam BigDecimal minLat,
            @RequestParam BigDecimal maxLat,
            @RequestParam BigDecimal minLon,
            @RequestParam BigDecimal maxLon) {
        List<Location> locations = locationService.findLocationsInBoundingBox(minLat, maxLat, minLon, maxLon);
        return ResponseEntity.ok(locations);
    }

    @GetMapping("/device/{deviceId}/ordered-by-distance")
    @Operation(summary = "Localisations par ordre de proximité", description = "Retourne les localisations triées par distance d'un point")
    public ResponseEntity<List<LocationService.LocationWithDistance>> findLocationsOrderedByDistance(
            @PathVariable UUID deviceId,
            @RequestParam BigDecimal latitude,
            @RequestParam BigDecimal longitude) {
        List<LocationService.LocationWithDistance> locations = 
                locationService.findLocationsOrderedByDistance(deviceId, latitude, longitude);
        return ResponseEntity.ok(locations);
    }

    // ========== Analyses de trajet ==========

    @GetMapping("/device/{deviceId}/distance")
    @Operation(summary = "Distance totale parcourue", description = "Calcule la distance totale parcourue par un appareil")
    public ResponseEntity<Double> calculateTotalDistance(
            @PathVariable UUID deviceId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime end) {
        double distance = locationService.calculateTotalDistance(deviceId, start, end);
        return ResponseEntity.ok(distance);
    }

    @GetMapping("/device/{deviceId}/distance-km")
    @Operation(summary = "Distance totale en kilomètres", description = "Calcule la distance totale parcourue en kilomètres")
    public ResponseEntity<Double> calculateTotalDistanceKm(
            @PathVariable UUID deviceId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime end) {
        double distance = locationService.calculateTotalDistanceKm(deviceId, start, end);
        return ResponseEntity.ok(distance);
    }

    @GetMapping("/device/{deviceId}/speeds")
    @Operation(summary = "Vitesses entre points", description = "Calcule les vitesses entre points consécutifs")
    public ResponseEntity<List<LocationService.SpeedSegment>> calculateSpeeds(@PathVariable UUID deviceId) {
        List<LocationService.SpeedSegment> speeds = locationService.calculateSpeeds(deviceId);
        return ResponseEntity.ok(speeds);
    }

    @GetMapping("/device/{deviceId}/average-speed")
    @Operation(summary = "Vitesse moyenne", description = "Calcule la vitesse moyenne sur une période")
    public ResponseEntity<Double> calculateAverageSpeed(
            @PathVariable UUID deviceId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime end) {
        double speed = locationService.calculateAverageSpeed(deviceId, start, end);
        return ResponseEntity.ok(speed);
    }

    @GetMapping("/device/{deviceId}/average-speed-kmh")
    @Operation(summary = "Vitesse moyenne en km/h", description = "Calcule la vitesse moyenne en kilomètres par heure")
    public ResponseEntity<Double> calculateAverageSpeedKmh(
            @PathVariable UUID deviceId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime end) {
        double speed = locationService.calculateAverageSpeedKmh(deviceId, start, end);
        return ResponseEntity.ok(speed);
    }

    @GetMapping("/device/{deviceId}/hourly-stats")
    @Operation(summary = "Statistiques horaires", description = "Obtient les statistiques horaires des localisations")
    public ResponseEntity<List<LocationService.HourlyStats>> getHourlyLocationStats(
            @PathVariable UUID deviceId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime end) {
        List<LocationService.HourlyStats> stats = locationService.getHourlyLocationStats(deviceId, start, end);
        return ResponseEntity.ok(stats);
    }

    // ========== Détection d'immobilité ==========

    @GetMapping("/device/{deviceId}/stationary")
    @Operation(summary = "Périodes d'immobilité", description = "Trouve les périodes où l'appareil est resté immobile")
    public ResponseEntity<List<Location>> findStationaryPeriods(
            @PathVariable UUID deviceId,
            @RequestParam(defaultValue = "0.0001") BigDecimal tolerance,
            @RequestParam(defaultValue = "5") int durationMinutes) {
        List<Location> locations = locationService.findStationaryPeriods(deviceId, tolerance, durationMinutes);
        return ResponseEntity.ok(locations);
    }

    @GetMapping("/device/{deviceId}/is-stationary")
    @Operation(summary = "Vérifier immobilité", description = "Vérifie si l'appareil est immobile depuis un certain temps")
    public ResponseEntity<Boolean> isDeviceStationary(
            @PathVariable UUID deviceId,
            @RequestParam(defaultValue = "15") int minutesThreshold) {
        boolean isStationary = locationService.isDeviceStationary(deviceId, minutesThreshold);
        return ResponseEntity.ok(isStationary);
    }

    // ========== Analyses de zones ==========

    @GetMapping("/zone/{zoneId}/devices")
    @Operation(summary = "Appareils dans une zone", description = "Trouve les appareils actuellement dans une zone")
    public ResponseEntity<List<Device>> findDevicesInZone(@PathVariable UUID zoneId) {
        List<Device> devices = locationService.findDevicesInZone(zoneId);
        return ResponseEntity.ok(devices);
    }

    @GetMapping("/device/{deviceId}/zone-time")
    @Operation(summary = "Temps passé dans les zones", description = "Calcule le temps passé dans chaque zone")
    public ResponseEntity<List<LocationService.ZoneTimeSpent>> calculateTimeSpentInZones(@PathVariable UUID deviceId) {
        List<LocationService.ZoneTimeSpent> timeSpent = locationService.calculateTimeSpentInZones(deviceId);
        return ResponseEntity.ok(timeSpent);
    }

    @GetMapping("/device/{deviceId}/zone-transitions")
    @Operation(summary = "Transitions de zones", description = "Détecte les entrées/sorties de zones")
    public ResponseEntity<List<LocationService.ZoneTransition>> detectZoneTransitions(
            @PathVariable UUID deviceId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime end) {
        List<LocationService.ZoneTransition> transitions = locationService.detectZoneTransitions(deviceId, start, end);
        return ResponseEntity.ok(transitions);
    }

    // ========== Statistiques globales ==========

    @GetMapping("/latest-per-device")
    @Operation(summary = "Dernières localisations par appareil", description = "Obtient la dernière localisation de chaque appareil")
    public ResponseEntity<Map<UUID, Location>> getLatestLocationPerDevice() {
        Map<UUID, Location> latestLocations = locationService.getLatestLocationPerDevice();
        return ResponseEntity.ok(latestLocations);
    }

    // ========== Maintenance ==========

    @DeleteMapping("/cleanup")
    @Operation(summary = "Nettoyer les anciennes localisations", description = "Supprime les localisations plus anciennes que X jours")
    public ResponseEntity<Integer> cleanupOldLocations(@RequestParam(defaultValue = "30") int retentionDays) {
        int deletedCount = locationService.cleanupOldLocations(retentionDays);
        return ResponseEntity.ok(deletedCount);
    }

    @DeleteMapping("/deduplicate")
    @Operation(summary = "Supprimer les doublons", description = "Supprime les localisations dupliquées")
    public ResponseEntity<Integer> deleteDuplicateLocations(@RequestParam(defaultValue = "5") int thresholdSeconds) {
        int deletedCount = locationService.deleteDuplicateLocations(thresholdSeconds);
        return ResponseEntity.ok(deletedCount);
    }

    // ========== Export ==========

    @GetMapping("/device/{deviceId}/export")
    @Operation(summary = "Exporter les localisations", description = "Exporte les localisations d'un appareil au format JSON")
    public ResponseEntity<List<Map<String, Object>>> exportLocations(
            @PathVariable UUID deviceId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime end) {
        List<Map<String, Object>> exports = locationService.exportLocations(deviceId, start, end);
        return ResponseEntity.ok(exports);
    }

    // ========== Endpoints utilitaires ==========

    @GetMapping("/health")
    @Operation(summary = "Vérifier la santé du service", description = "Endpoint de vérification")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Location Service is running");
    }

    // ========== Gestion des exceptions ==========

    @ExceptionHandler(IllegalArgumentException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ResponseEntity<String> handleIllegalArgumentException(IllegalArgumentException ex) {
        return ResponseEntity.badRequest().body(ex.getMessage());
    }

    @ExceptionHandler(ResourceNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public ResponseEntity<String> handleResourceNotFoundException(ResourceNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
    }
}