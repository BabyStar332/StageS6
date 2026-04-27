package com.familytracker.repository;

import com.familytracker.entity.Device;
import com.familytracker.enums.GPSSignal;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface DeviceRepository extends JpaRepository<Device, UUID> {

    // ========== Recherches de base ==========
    
    Optional<Device> findByPhoneReference(String phoneReference);
    boolean existsByPhoneReference(String phoneReference);
    List<Device> findByUserId(String userId);
    Page<Device> findByUserId(String userId, Pageable pageable);
    long countByUserId(String userId);
    
    // ========== Recherches par status ==========
    
    List<Device> findByOnlineTrue();
    List<Device> findByOnlineFalse();
    List<Device> findByUserIdAndOnlineTrue(String userId);
    List<Device> findByBatteryLevelLessThan(int batteryLevel);
    List<Device> findByGpsSignal(GPSSignal gpsSignal);
    
    // ========== Recherches temporelles ==========
    
    List<Device> findByLastConnectionBefore(LocalDateTime dateTime);
    List<Device> findByLastConnectionAfter(LocalDateTime dateTime);
    
    @Query("SELECT d FROM Device d WHERE d.online = true AND d.lastConnection < :timeout")
    List<Device> findOnlineDevicesWithTimeout(@Param("timeout") LocalDateTime timeout);
    
    // ========== Mises à jour en masse ==========
    
    @Modifying
    @Transactional
    @Query("UPDATE Device d SET d.online = :online WHERE d.userId = :userId")
    void updateOnlineStatusByUserId(@Param("userId") String userId, @Param("online") Boolean online);
    
    @Modifying
    @Transactional
    @Query("UPDATE Device d SET d.batteryLevel = :batteryLevel WHERE d.phoneReference = :phoneReference")
    int updateBatteryLevel(@Param("phoneReference") String phoneReference, @Param("batteryLevel") Integer batteryLevel);
    
    @Modifying
    @Transactional
    @Query("UPDATE Device d SET d.lastConnection = :lastConnection, d.online = true WHERE d.phoneReference = :phoneReference")
    int updateLastConnection(@Param("phoneReference") String phoneReference, @Param("lastConnection") LocalDateTime lastConnection);
    
    // ========== Requêtes complexes ==========
    
    @Query("SELECT DISTINCT d FROM Device d LEFT JOIN FETCH d.locations l " +
           "WHERE d.userId = :userId AND l.timestamp = (" +
           "SELECT MAX(l2.timestamp) FROM Location l2 WHERE l2.device = d)")
    List<Device> findDevicesWithLatestLocations(@Param("userId") String userId);
    
    @Query("SELECT COUNT(d) FROM Device d WHERE d.userId = :userId AND d.online = :online")
    long countDevicesByOnlineStatus(@Param("userId") String userId, @Param("online") Boolean online);

    @Query("SELECT d FROM Device d WHERE d.batteryLevel < :batteryThreshold AND d.gpsSignal = :signal")
    List<Device> findDevicesWithLowBatteryAndWeakGps(
            @Param("batteryThreshold") int batteryThreshold,
            @Param("signal") GPSSignal signal);
    
    @Modifying
    @Transactional
    @Query("DELETE FROM Device d WHERE d.userId = :userId")
    void deleteAllByUserId(@Param("userId") String userId);
}