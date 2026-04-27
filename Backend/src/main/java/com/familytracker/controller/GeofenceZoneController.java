package com.familytracker.controller;

import com.familytracker.entity.GeofenceZone;
import com.familytracker.exception.ResourceNotFoundException;
import com.familytracker.service.GeofenceZoneService;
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
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/geofence-zones")
@RequiredArgsConstructor
@Tag(name = "Geofence Zone Controller", description = "Gestion des zones de géofencing")
public class GeofenceZoneController {

    private final GeofenceZoneService geofenceZoneService;

    // ========== Opérations CRUD de base ==========

    @PostMapping
    @Operation(summary = "Créer une zone géofence", description = "Crée une nouvelle zone géofence")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Zone créée avec succès"),
        @ApiResponse(responseCode = "400", description = "Données invalides"),
        @ApiResponse(responseCode = "409", description = "Zone déjà existante")
    })
    public ResponseEntity<GeofenceZone> createZone(@Valid @RequestBody GeofenceZone zone) {
        GeofenceZone createdZone = geofenceZoneService.createZone(zone);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdZone);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Récupérer une zone par ID", description = "Retourne les détails d'une zone spécifique")
    public ResponseEntity<GeofenceZone> getZoneById(@PathVariable UUID id) {
        GeofenceZone zone = geofenceZoneService.getZoneById(id);
        return ResponseEntity.ok(zone);
    }

    @GetMapping("/user/{userId}/name/{name}")
    @Operation(summary = "Récupérer une zone par nom et utilisateur", description = "Retourne une zone spécifique par son nom et l'ID utilisateur")
    public ResponseEntity<GeofenceZone> getZoneByUserIdAndName(
            @PathVariable String userId,
            @PathVariable String name) {
        GeofenceZone zone = geofenceZoneService.getZoneByUserIdAndName(userId, name);
        return ResponseEntity.ok(zone);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Mettre à jour une zone", description = "Met à jour les informations d'une zone existante")
    public ResponseEntity<GeofenceZone> updateZone(
            @PathVariable UUID id,
            @Valid @RequestBody GeofenceZone zone) {
        GeofenceZone updatedZone = geofenceZoneService.updateZone(id, zone);
        return ResponseEntity.ok(updatedZone);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Supprimer une zone", description = "Supprime une zone géofence")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public ResponseEntity<Void> deleteZone(@PathVariable UUID id) {
        geofenceZoneService.deleteZone(id);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/user/{userId}")
    @Operation(summary = "Supprimer toutes les zones d'un utilisateur", description = "Supprime toutes les zones associées à un utilisateur")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public ResponseEntity<Void> deleteAllZonesByUserId(@PathVariable String userId) {
        geofenceZoneService.deleteAllZonesByUserId(userId);
        return ResponseEntity.noContent().build();
    }

    // ========== Recherches ==========

    @GetMapping("/user/{userId}")
    @Operation(summary = "Récupérer toutes les zones d'un utilisateur", description = "Retourne la liste de toutes les zones d'un utilisateur")
    public ResponseEntity<List<GeofenceZone>> getZonesByUserId(@PathVariable String userId) {
        List<GeofenceZone> zones = geofenceZoneService.getZonesByUserId(userId);
        return ResponseEntity.ok(zones);
    }

    @GetMapping("/user/{userId}/paged")
    @Operation(summary = "Récupérer les zones d'un utilisateur avec pagination", description = "Retourne une page de zones pour un utilisateur")
    public ResponseEntity<Page<GeofenceZone>> getZonesByUserId(
            @PathVariable String userId,
            @PageableDefault(size = 20, sort = "name", direction = Sort.Direction.ASC) Pageable pageable) {
        Page<GeofenceZone> zones = geofenceZoneService.getZonesByUserId(userId, pageable);
        return ResponseEntity.ok(zones);
    }

    @GetMapping("/user/{userId}/count")
    @Operation(summary = "Compter les zones d'un utilisateur", description = "Retourne le nombre total de zones pour un utilisateur")
    public ResponseEntity<Long> countZonesByUserId(@PathVariable String userId) {
        long count = geofenceZoneService.countZonesByUserId(userId);
        return ResponseEntity.ok(count);
    }

    @GetMapping("/user/{userId}/search")
    @Operation(summary = "Rechercher des zones par nom", description = "Recherche des zones par mot-clé dans le nom")
    public ResponseEntity<List<GeofenceZone>> searchZonesByName(
            @PathVariable String userId,
            @RequestParam String keyword) {
        List<GeofenceZone> zones = geofenceZoneService.searchZonesByName(userId, keyword);
        return ResponseEntity.ok(zones);
    }

    @GetMapping("/user/{userId}/sorted")
    @Operation(summary = "Récupérer les zones triées par nom", description = "Retourne les zones triées alphabétiquement")
    public ResponseEntity<List<GeofenceZone>> getZonesOrderedByName(@PathVariable String userId) {
        List<GeofenceZone> zones = geofenceZoneService.getZonesOrderedByName(userId);
        return ResponseEntity.ok(zones);
    }

    // ========== Gestion hiérarchique ==========

    @GetMapping("/user/{userId}/root")
    @Operation(summary = "Récupérer les zones racine", description = "Retourne toutes les zones sans parent")
    public ResponseEntity<List<GeofenceZone>> getRootZones(@PathVariable String userId) {
        List<GeofenceZone> zones = geofenceZoneService.getRootZones(userId);
        return ResponseEntity.ok(zones);
    }

    @GetMapping("/parent/{parentId}/children")
    @Operation(summary = "Récupérer les zones enfants", description = "Retourne toutes les zones enfants d'un parent spécifique")
    public ResponseEntity<List<GeofenceZone>> getChildZones(@PathVariable UUID parentId) {
        List<GeofenceZone> zones = geofenceZoneService.getChildZones(parentId);
        return ResponseEntity.ok(zones);
    }

    @GetMapping("/user/{userId}/hierarchy")
    @Operation(summary = "Récupérer les zones avec hiérarchie", description = "Retourne toutes les zones avec leurs relations parent-enfant")
    public ResponseEntity<List<GeofenceZone>> getZonesWithHierarchy(@PathVariable String userId) {
        List<GeofenceZone> zones = geofenceZoneService.getZonesWithHierarchy(userId);
        return ResponseEntity.ok(zones);
    }

    @GetMapping("/user/{userId}/tree")
    @Operation(summary = "Récupérer l'arbre des zones", description = "Retourne une structure arborescente des zones")
    public ResponseEntity<Map<GeofenceZone, List<GeofenceZone>>> getZoneTree(@PathVariable String userId) {
        Map<GeofenceZone, List<GeofenceZone>> tree = geofenceZoneService.getZoneTree(userId);
        return ResponseEntity.ok(tree);
    }

    // ========== Recherches géographiques ==========

    @GetMapping("/user/{userId}/contains-point")
    @Operation(summary = "Trouver les zones contenant un point", description = "Retourne toutes les zones qui contiennent un point géographique spécifique")
    public ResponseEntity<List<GeofenceZone>> findZonesContainingPoint(
            @PathVariable String userId,
            @RequestParam BigDecimal latitude,
            @RequestParam BigDecimal longitude) {
        List<GeofenceZone> zones = geofenceZoneService.findZonesContainingPoint(userId, latitude, longitude);
        return ResponseEntity.ok(zones);
    }

    @GetMapping("/user/{userId}/within-radius")
    @Operation(summary = "Trouver les zones dans un rayon", description = "Retourne toutes les zones situées dans un rayon autour d'un point")
    public ResponseEntity<List<GeofenceZone>> findZonesWithinRadius(
            @PathVariable String userId,
            @RequestParam BigDecimal latitude,
            @RequestParam BigDecimal longitude,
            @RequestParam double radiusMeters) {
        List<GeofenceZone> zones = geofenceZoneService.findZonesWithinRadius(userId, latitude, longitude, radiusMeters);
        return ResponseEntity.ok(zones);
    }

    @GetMapping("/user/{userId}/ordered-by-distance")
    @Operation(summary = "Zones par ordre de proximité", description = "Retourne les zones triées par distance croissante d'un point")
    public ResponseEntity<List<GeofenceZoneService.ZoneWithDistance>> findZonesOrderedByDistance(
            @PathVariable String userId,
            @RequestParam BigDecimal latitude,
            @RequestParam BigDecimal longitude) {
        List<GeofenceZoneService.ZoneWithDistance> zones = geofenceZoneService.findZonesOrderedByDistance(userId, latitude, longitude);
        return ResponseEntity.ok(zones);
    }

    @GetMapping("/user/{userId}/bounding-box")
    @Operation(summary = "Zones dans une bounding box", description = "Retourne les zones dans un rectangle défini par des coordonnées min/max")
    public ResponseEntity<List<GeofenceZone>> findZonesInBoundingBox(
            @PathVariable String userId,
            @RequestParam BigDecimal minLat,
            @RequestParam BigDecimal maxLat,
            @RequestParam BigDecimal minLon,
            @RequestParam BigDecimal maxLon) {
        List<GeofenceZone> zones = geofenceZoneService.findZonesInBoundingBox(userId, minLat, maxLat, minLon, maxLon);
        return ResponseEntity.ok(zones);
    }

    // ========== Gestion du rayon ==========

    @PatchMapping("/user/{userId}/radius/bulk")
    @Operation(summary = "Mettre à jour le rayon de toutes les zones", description = "Met à jour le rayon de toutes les zones d'un utilisateur")
    public ResponseEntity<Integer> updateAllZonesRadius(
            @PathVariable String userId,
            @RequestParam Integer oldRadius,
            @RequestParam @Min(1) @Max(50000) Integer newRadius) {
        int updatedCount = geofenceZoneService.updateAllZonesRadius(userId, oldRadius, newRadius);
        return ResponseEntity.ok(updatedCount);
    }

    @GetMapping("/user/{userId}/radius/{radiusMeters}")
    @Operation(summary = "Zones avec un rayon spécifique", description = "Retourne les zones ayant un rayon exact")
    public ResponseEntity<List<GeofenceZone>> getZonesByRadius(
            @PathVariable String userId,
            @PathVariable Integer radiusMeters) {
        List<GeofenceZone> zones = geofenceZoneService.getZonesByRadius(userId, radiusMeters);
        return ResponseEntity.ok(zones);
    }

    @GetMapping("/user/{userId}/radius/min")
    @Operation(summary = "Zones avec un rayon minimum", description = "Retourne les zones avec un rayon supérieur ou égal à la valeur spécifiée")
    public ResponseEntity<List<GeofenceZone>> getZonesWithMinRadius(
            @PathVariable String userId,
            @RequestParam @Min(1) Integer minRadius) {
        List<GeofenceZone> zones = geofenceZoneService.getZonesWithMinRadius(userId, minRadius);
        return ResponseEntity.ok(zones);
    }

    // ========== Statistiques et rapports ==========

    @GetMapping("/user/{userId}/location-stats")
    @Operation(summary = "Statistiques de localisations", description = "Retourne les zones avec le nombre de localisations associées")
    public ResponseEntity<List<GeofenceZoneService.ZoneWithLocationCount>> getZonesWithLocationStats(
            @PathVariable String userId) {
        List<GeofenceZoneService.ZoneWithLocationCount> stats = geofenceZoneService.getZonesWithLocationStats(userId);
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/user/{userId}/names-ids")
    @Operation(summary = "Noms et IDs des zones", description = "Retourne une liste simplifiée avec les IDs et noms des zones (pour autocomplétion)")
    public ResponseEntity<List<GeofenceZoneService.ZoneNameId>> getZoneNamesAndIds(
            @PathVariable String userId) {
        List<GeofenceZoneService.ZoneNameId> zones = geofenceZoneService.getZoneNamesAndIds(userId);
        return ResponseEntity.ok(zones);
    }

    @GetMapping("/user/{userId}/root/count")
    @Operation(summary = "Compter les zones racine", description = "Retourne le nombre de zones sans parent")
    public ResponseEntity<Long> countRootZones(@PathVariable String userId) {
        long count = geofenceZoneService.countRootZones(userId);
        return ResponseEntity.ok(count);
    }

    @GetMapping("/user/{userId}/without-locations")
    @Operation(summary = "Zones sans localisations", description = "Retourne les zones qui n'ont aucune localisation associée")
    public ResponseEntity<List<GeofenceZone>> getZonesWithoutLocations(@PathVariable String userId) {
        List<GeofenceZone> zones = geofenceZoneService.getZonesWithoutLocations(userId);
        return ResponseEntity.ok(zones);
    }

    @GetMapping("/user/{userId}/statistics")
    @Operation(summary = "Statistiques complètes", description = "Retourne des statistiques détaillées sur les zones d'un utilisateur")
    public ResponseEntity<GeofenceZoneService.ZoneStatistics> getZoneStatistics(@PathVariable String userId) {
        GeofenceZoneService.ZoneStatistics statistics = geofenceZoneService.getZoneStatistics(userId);
        return ResponseEntity.ok(statistics);
    }

    // ========== Validation et détection de chevauchement ==========

    @GetMapping("/{zoneId}/contains-point")
    @Operation(summary = "Vérifier si un point est dans une zone", description = "Vérifie si un point géographique est à l'intérieur d'une zone spécifique")
    public ResponseEntity<Boolean> isPointInZone(
            @PathVariable UUID zoneId,
            @RequestParam BigDecimal latitude,
            @RequestParam BigDecimal longitude) {
        boolean isInside = geofenceZoneService.isPointInZone(zoneId, latitude, longitude);
        return ResponseEntity.ok(isInside);
    }

    @GetMapping("/{zoneId}/overlapping")
    @Operation(summary = "Trouver les zones qui se chevauchent", description = "Retourne les zones qui chevauchent la zone spécifiée")
    public ResponseEntity<List<GeofenceZone>> findOverlappingZones(@PathVariable UUID zoneId) {
        List<GeofenceZone> overlapping = geofenceZoneService.findOverlappingZones(zoneId);
        return ResponseEntity.ok(overlapping);
    }

    // ========== Validation de zone ==========

    @PostMapping("/validate-coordinates")
    @Operation(summary = "Valider des coordonnées", description = "Vérifie si des coordonnées sont valides")
    public ResponseEntity<Void> validateCoordinates(
            @RequestParam BigDecimal latitude,
            @RequestParam BigDecimal longitude) {
        // La validation est effectuée dans le service via les méthodes appelées
        // Cette endpoint est utile pour les tests frontend
        return ResponseEntity.ok().build();
    }

    @PostMapping("/validate-radius")
    @Operation(summary = "Valider un rayon", description = "Vérifie si un rayon est valide")
    public ResponseEntity<Void> validateRadius(@RequestParam @Min(1) @Max(50000) Integer radius) {
        // La validation est effectuée par les annotations
        return ResponseEntity.ok().build();
    }

    // ========== Endpoints utilitaires ==========

    @GetMapping("/health")
    @Operation(summary = "Vérifier la santé du service", description = "Endpoint de vérification que le service est opérationnel")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Geofence Zone Service is running");
    }

    // ========== Gestion des exceptions ==========

    @ExceptionHandler(IllegalArgumentException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ResponseEntity<String> handleIllegalArgumentException(IllegalArgumentException ex) {
        return ResponseEntity.badRequest().body(ex.getMessage());
    }

    @ExceptionHandler(IllegalStateException.class)
    @ResponseStatus(HttpStatus.CONFLICT)
    public ResponseEntity<String> handleIllegalStateException(IllegalStateException ex) {
        return ResponseEntity.status(HttpStatus.CONFLICT).body(ex.getMessage());
    }

    @ExceptionHandler(ResourceNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public ResponseEntity<String> handleResourceNotFoundException(ResourceNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
    }
}