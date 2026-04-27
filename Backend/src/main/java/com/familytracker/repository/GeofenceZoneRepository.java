package com.familytracker.repository;

import com.familytracker.entity.GeofenceZone;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface GeofenceZoneRepository extends JpaRepository<GeofenceZone, UUID> {

    // ========== Recherches de base ==========
    
    Optional<GeofenceZone> findByUserIdAndName(String userId, String name);
    boolean existsByUserIdAndName(String userId, String name);
    List<GeofenceZone> findByUserId(String userId);
    Page<GeofenceZone> findByUserId(String userId, Pageable pageable);
    long countByUserId(String userId);
    
    // ========== Recherches hiérarchiques ==========
    
    List<GeofenceZone> findByUserIdAndParentIsNull(String userId);
    
    // CORRECTION: Long -> UUID
    List<GeofenceZone> findByParentId(UUID parentId);
    List<GeofenceZone> findByUserIdAndParentId(String userId, UUID parentId);
    
    @Query("SELECT DISTINCT z FROM GeofenceZone z " +
           "LEFT JOIN FETCH z.parent " +
           "WHERE z.userId = :userId")
    List<GeofenceZone> findZonesWithHierarchy(@Param("userId") String userId);
    
    // ========== Recherches géographiques ==========
    
    @Query("SELECT z FROM GeofenceZone z WHERE z.userId = :userId AND " +
           "(6371000 * acos(cos(radians(:latitude)) * cos(radians(z.latitude)) * " +
           "cos(radians(z.longitude) - radians(:longitude)) + " +
           "sin(radians(:latitude)) * sin(radians(z.latitude)))) <= z.radiusMeters")
    List<GeofenceZone> findZonesContainingPoint(
            @Param("userId") String userId,
            @Param("latitude") BigDecimal latitude,
            @Param("longitude") BigDecimal longitude);
    
    @Query("SELECT z FROM GeofenceZone z WHERE z.userId = :userId AND " +
           "(6371000 * acos(cos(radians(:latitude)) * cos(radians(z.latitude)) * " +
           "cos(radians(z.longitude) - radians(:longitude)) + " +
           "sin(radians(:latitude)) * sin(radians(z.latitude)))) <= :radius")
    List<GeofenceZone> findZonesWithinRadius(
            @Param("userId") String userId,
            @Param("latitude") BigDecimal latitude,
            @Param("longitude") BigDecimal longitude,
            @Param("radius") double radius);
    
    @Query("SELECT z, (6371000 * acos(cos(radians(:latitude)) * cos(radians(z.latitude)) * " +
           "cos(radians(z.longitude) - radians(:longitude)) + " +
           "sin(radians(:latitude)) * sin(radians(z.latitude)))) AS distance " +
           "FROM GeofenceZone z WHERE z.userId = :userId " +
           "ORDER BY distance")
    List<Object[]> findZonesOrderedByDistance(
            @Param("userId") String userId,
            @Param("latitude") BigDecimal latitude,
            @Param("longitude") BigDecimal longitude);
    
    List<GeofenceZone> findByUserIdAndRadiusMeters(String userId, Integer radiusMeters);
    
    // ========== Recherches avancées ==========
    
    List<GeofenceZone> findByUserIdAndNameContainingIgnoreCase(String userId, String name);

    @Query("SELECT z FROM GeofenceZone z WHERE z.userId = :userId AND " +
           "z.latitude BETWEEN :minLat AND :maxLat AND " +
           "z.longitude BETWEEN :minLon AND :maxLon")
    List<GeofenceZone> findZonesInBoundingBox(
            @Param("userId") String userId,
            @Param("minLat") BigDecimal minLat,
            @Param("maxLat") BigDecimal maxLat,
            @Param("minLon") BigDecimal minLon,
            @Param("maxLon") BigDecimal maxLon);

    @Query("SELECT COUNT(z) FROM GeofenceZone z WHERE z.userId = :userId AND z.parent IS NULL")
    long countRootZones(@Param("userId") String userId);
    
    @Query("SELECT z FROM GeofenceZone z WHERE z.userId = :userId AND z.locations IS EMPTY")
    List<GeofenceZone> findZonesWithoutLocations(@Param("userId") String userId);
    
    // ========== Mises à jour en masse ==========
    
    @Modifying
    @Transactional
    @Query("UPDATE GeofenceZone z SET z.radiusMeters = :newRadius WHERE z.userId = :userId AND z.radiusMeters = :oldRadius")
    int updateRadiusByUserId(
            @Param("userId") String userId,
            @Param("oldRadius") Integer oldRadius,
            @Param("newRadius") Integer newRadius);
    
    @Modifying
    @Transactional
    void deleteByUserId(String userId);
    
    // CORRECTION: Long -> UUID
    @Modifying
    @Transactional
    void deleteByParentId(UUID parentId);
    
    // ========== Requêtes personnalisées avec projections ==========
    
    @Query("SELECT z.id, z.name FROM GeofenceZone z WHERE z.userId = :userId")
    List<Object[]> findZoneNamesAndIds(@Param("userId") String userId);
    
    @Query("SELECT z, COUNT(l) FROM GeofenceZone z " +
           "LEFT JOIN z.locations l " +
           "WHERE z.userId = :userId " +
           "GROUP BY z")
    List<Object[]> findZonesWithLocationCount(@Param("userId") String userId);
    
    // ========== Méthodes utilitaires supplémentaires ==========
    
    // CORRECTION: Long -> UUID
    @Query("SELECT z FROM GeofenceZone z WHERE z.userId = :userId AND z.id != :zoneId AND " +
           "z.latitude BETWEEN :minLat AND :maxLat AND " +
           "z.longitude BETWEEN :minLon AND :maxLon")
    List<GeofenceZone> findOverlappingZones(
            @Param("userId") String userId,
            @Param("zoneId") UUID zoneId,
            @Param("minLat") BigDecimal minLat,
            @Param("maxLat") BigDecimal maxLat,
            @Param("minLon") BigDecimal minLon,
            @Param("maxLon") BigDecimal maxLon);
    
    List<GeofenceZone> findByUserIdOrderByNameAsc(String userId);
    
    List<GeofenceZone> findByUserIdAndRadiusMetersGreaterThanEqual(String userId, Integer minRadius);
}