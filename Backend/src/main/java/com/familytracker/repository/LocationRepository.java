package com.familytracker.repository;

import com.familytracker.entity.Location;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface LocationRepository extends JpaRepository<Location, UUID> {

       // ========== Recherches par appareil ==========

       List<Location> findByDeviceId(UUID deviceId);

       Page<Location> findByDeviceId(UUID deviceId, Pageable pageable);

       List<Location> findByDeviceIdAndTimestampBetween(UUID deviceId, OffsetDateTime start, OffsetDateTime end);

       Optional<Location> findFirstByDeviceIdOrderByTimestampDesc(UUID deviceId);

       Optional<Location> findFirstByDeviceIdOrderByTimestampAsc(UUID deviceId);

       long countByDeviceId(UUID deviceId);

       @Modifying
       @Transactional
       void deleteByDeviceId(UUID deviceId);

       // ========== Recherches par zone géofence ==========

       List<Location> findByGeofenceZoneId(UUID geofenceZoneId);

       List<Location> findByGeofenceZoneIdAndTimestampBetween(UUID geofenceZoneId, OffsetDateTime start,
                     OffsetDateTime end);

       @Query("SELECT COUNT(l) FROM Location l WHERE l.geofenceZone.id = :zoneId")
       long countByGeofenceZoneId(@Param("zoneId") UUID zoneId);

       Optional<Location> findFirstByGeofenceZoneIdOrderByTimestampDesc(UUID geofenceZoneId);

       // ========== Recherches temporelles ==========

       List<Location> findByTimestampAfter(OffsetDateTime timestamp);

       List<Location> findByTimestampBefore(OffsetDateTime timestamp);

       List<Location> findByTimestampBetween(OffsetDateTime start, OffsetDateTime end);

       @Query("SELECT l FROM Location l WHERE l.timestamp >= :since")
       List<Location> findRecentLocations(@Param("since") OffsetDateTime since);

       @Modifying
       @Transactional
       void deleteByTimestampBefore(OffsetDateTime timestamp);

       // ========== Recherches géographiques ==========

       @Query("SELECT l FROM Location l WHERE " +
                     "(6371000 * acos(cos(radians(:latitude)) * cos(radians(l.latitude)) * " +
                     "cos(radians(l.longitude) - radians(:longitude)) + " +
                     "sin(radians(:latitude)) * sin(radians(l.latitude)))) <= :radius")
       List<Location> findLocationsWithinRadius(
                     @Param("latitude") BigDecimal latitude,
                     @Param("longitude") BigDecimal longitude,
                     @Param("radius") double radius);

       @Query("SELECT l FROM Location l WHERE " +
                     "l.latitude BETWEEN :minLat AND :maxLat AND " +
                     "l.longitude BETWEEN :minLon AND :maxLon")
       List<Location> findLocationsInBoundingBox(
                     @Param("minLat") BigDecimal minLat,
                     @Param("maxLat") BigDecimal maxLat,
                     @Param("minLon") BigDecimal minLon,
                     @Param("maxLon") BigDecimal maxLon);

       @Query("SELECT l, (6371000 * acos(cos(radians(:latitude)) * cos(radians(l.latitude)) * " +
                     "cos(radians(l.longitude) - radians(:longitude)) + " +
                     "sin(radians(:latitude)) * sin(radians(l.latitude)))) AS distance " +
                     "FROM Location l WHERE l.device.id = :deviceId " +
                     "ORDER BY distance")
       List<Object[]> findLocationsOrderedByDistance(
                     @Param("deviceId") UUID deviceId,
                     @Param("latitude") BigDecimal latitude,
                     @Param("longitude") BigDecimal longitude);

       // ========== Requêtes avec agrégations ==========

       @Query(value = "SELECT SUM(ST_Distance_Sphere(" +
                     "POINT(prev_longitude, prev_latitude), " +
                     "POINT(longitude, latitude))) " +
                     "FROM (" +
                     "   SELECT latitude, longitude, " +
                     "          LAG(latitude) OVER (ORDER BY timestamp) as prev_latitude, " +
                     "          LAG(longitude) OVER (ORDER BY timestamp) as prev_longitude " +
                     "   FROM locations WHERE device_id = CAST(:deviceId AS UUID) " +
                     "   AND timestamp BETWEEN :start AND :end" +
                     ") t WHERE prev_latitude IS NOT NULL", nativeQuery = true)
       Double calculateTotalDistance(
                     @Param("deviceId") String deviceId,
                     @Param("start") OffsetDateTime start,
                     @Param("end") OffsetDateTime end);

       @Query(value = "SELECT " +
                     "   row_to_json(l1) as location1, " +
                     "   row_to_json(l2) as location2, " +
                     "   (6371000 * acos(cos(radians(l1.latitude)) * cos(radians(l2.latitude)) * " +
                     "    cos(radians(l2.longitude) - radians(l1.longitude)) + " +
                     "    sin(radians(l1.latitude)) * sin(radians(l2.latitude)))) / " +
                     "   EXTRACT(EPOCH FROM (l2.timestamp - l1.timestamp)) AS speed " +
                     "FROM locations l1, locations l2 " +
                     "WHERE l1.device_id = CAST(:deviceId AS UUID) " +
                     "AND l2.device_id = CAST(:deviceId AS UUID) " +
                     "AND l2.timestamp > l1.timestamp " +
                     "AND NOT EXISTS (SELECT 1 FROM locations l3 WHERE l3.device_id = CAST(:deviceId AS UUID) " +
                     "AND l3.timestamp BETWEEN l1.timestamp AND l2.timestamp " +
                     "AND l3.id != l1.id AND l3.id != l2.id)", nativeQuery = true)
       List<Object[]> calculateSpeedsBetweenConsecutivePoints(@Param("deviceId") UUID deviceId);

       @Query("SELECT DATE_TRUNC('hour', l.timestamp) as hour, " +
                     "COUNT(l) as point_count, " +
                     "MIN(l.timestamp) as first_point, " +
                     "MAX(l.timestamp) as last_point " +
                     "FROM Location l " +
                     "WHERE l.device.id = :deviceId " +
                     "AND l.timestamp BETWEEN :start AND :end " +
                     "GROUP BY DATE_TRUNC('hour', l.timestamp) " +
                     "ORDER BY hour")
       List<Object[]> getHourlyLocationStats(
                     @Param("deviceId") UUID deviceId,
                     @Param("start") OffsetDateTime start,
                     @Param("end") OffsetDateTime end);

       // ========== Requêtes avec conditions complexes ==========

       @Query(value = "SELECT l1.* FROM locations l1 WHERE l1.device_id = CAST(:deviceId AS UUID) " +
                     "AND EXISTS (SELECT 1 FROM locations l2 WHERE l2.device_id = CAST(:deviceId AS UUID) " +
                     "AND l2.id != l1.id " +
                     "AND ABS(l2.latitude - l1.latitude) < CAST(:tolerance AS DECIMAL) " +
                     "AND ABS(l2.longitude - l1.longitude) < CAST(:tolerance AS DECIMAL) " +
                     "AND l2.timestamp BETWEEN l1.timestamp AND (l1.timestamp + (CAST(:durationMinute AS INTEGER) || ' minutes')::interval))", nativeQuery = true)
       List<Location> findStationaryLocations(
                     @Param("deviceId") UUID deviceId,
                     @Param("tolerance") BigDecimal tolerance,
                     @Param("durationMinute") int durationMinute);

       List<Location> findByGeofenceZoneIsNull();

       List<Location> findByDeviceIdAndGeofenceZoneIsNull(UUID deviceId);

       @Query("SELECT DISTINCT l FROM Location l " +
                     "LEFT JOIN FETCH l.geofenceZone " +
                     "WHERE l.device.id = :deviceId " +
                     "ORDER BY l.timestamp DESC")
       List<Location> findLocationsWithZonesByDeviceId(@Param("deviceId") UUID deviceId);

       // ========== Statistiques et analyses ==========

       @Query("SELECT l.device.id, l.latitude, l.longitude, l.timestamp " +
                     "FROM Location l WHERE l.timestamp IN (" +
                     "   SELECT MAX(l2.timestamp) FROM Location l2 WHERE l2.device.id = l.device.id" +
                     ")")
       List<Object[]> getLatestLocationPerDevice();

       @Query("SELECT DISTINCT l.device FROM Location l " +
                     "WHERE l.geofenceZone.id = :zoneId " +
                     "AND l.timestamp = (SELECT MAX(l2.timestamp) FROM Location l2 WHERE l2.device = l.device)")
       List<com.familytracker.entity.Device> findDevicesInZone(@Param("zoneId") UUID zoneId);

       // CORRECTION: Version native query pour calculateTimeSpentInZones
       @Query(value = "SELECT jsonb_build_object(" +
                     "'geofenceZoneId', gz.id, " +
                     "'geofenceZoneName', gz.name, " +
                     "'geofenceZoneUserId', gz.user_id, " +
                     "'entryTime', MIN(l.timestamp), " +
                     "'exitTime', MAX(l.timestamp), " +
                     "'durationSeconds', EXTRACT(EPOCH FROM (MAX(l.timestamp) - MIN(l.timestamp))) " +
                     ") " +
                     "FROM locations l " +
                     "JOIN geofence_zones gz ON l.geofence_zone_id = gz.id " +
                     "WHERE l.device_id = CAST(:deviceId AS UUID) " +
                     "AND l.geofence_zone_id IS NOT NULL " +
                     "GROUP BY gz.id, gz.name, gz.user_id, DATE_TRUNC('hour', l.timestamp)", nativeQuery = true)
       List<Object[]> calculateTimeSpentInZones(@Param("deviceId") UUID deviceId);

       // ========== Méthodes utilitaires ==========

       @Modifying
       @Transactional
       @Query(value = "DELETE FROM locations l1 USING locations l2 " +
                     "WHERE l1.id > l2.id " +
                     "AND l1.device_id = CAST(l2.device_id AS UUID) " +
                     "AND l1.latitude = l2.latitude " +
                     "AND l1.longitude = l2.longitude " +
                     "AND ABS(EXTRACT(EPOCH FROM (l1.timestamp - l2.timestamp))) < :thresholdSeconds", nativeQuery = true)
       int deleteDuplicateLocations(@Param("thresholdSeconds") int thresholdSeconds);

       @Query("SELECT new map(l.id as id, l.latitude as lat, l.longitude as lng, l.timestamp as time) " +
                     "FROM Location l WHERE l.device.id = :deviceId AND l.timestamp BETWEEN :start AND :end")
       List<Object> exportLocationsAsJson(
                     @Param("deviceId") UUID deviceId,
                     @Param("start") OffsetDateTime start,
                     @Param("end") OffsetDateTime end);
}