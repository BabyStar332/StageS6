package com.familytracker.repository;

import com.familytracker.entity.Notification;
import com.familytracker.enums.NotificationType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, UUID> {

    // ========== Recherches de base ==========
    
    List<Notification> findByType(NotificationType type);
    Page<Notification> findByType(NotificationType type, Pageable pageable);
    long countByType(NotificationType type);
    List<Notification> findByMessage(String message);
    List<Notification> findByMessageContainingIgnoreCase(String keyword);
    
    // ========== Recherches par status de lecture ==========
    
    List<Notification> findByReadFalse();
    List<Notification> findByReadTrue();
    List<Notification> findByReadFalseAndType(NotificationType type);
    long countByReadFalse();
    long countByReadFalseAndType(NotificationType type);
    
    @Modifying
    @Transactional
    @Query("UPDATE Notification n SET n.read = true WHERE n.read = false")
    int markAllAsRead();
    
    @Modifying
    @Transactional
    @Query("UPDATE Notification n SET n.read = true WHERE n.type = :type AND n.read = false")
    int markAsReadByType(@Param("type") NotificationType type);
    
    @Modifying
    @Transactional
    @Query("UPDATE Notification n SET n.read = true WHERE n.id = :notificationId")
    int markAsReadById(@Param("notificationId") UUID notificationId);
    
    // ========== Recherches par appareil (ManyToMany) ==========
    
    @Query("SELECT DISTINCT n FROM Notification n JOIN n.devices d WHERE d.id = :deviceId")
    List<Notification> findByDeviceId(@Param("deviceId") UUID deviceId);
    
    @Query("SELECT DISTINCT n FROM Notification n JOIN n.devices d WHERE d.id = :deviceId")
    Page<Notification> findByDeviceId(@Param("deviceId") UUID deviceId, Pageable pageable);
    
    @Query("SELECT DISTINCT n FROM Notification n JOIN n.devices d WHERE d.id = :deviceId AND n.read = false")
    List<Notification> findUnreadByDeviceId(@Param("deviceId") UUID deviceId);
    
    @Query("SELECT DISTINCT n FROM Notification n JOIN n.devices d WHERE d.id = :deviceId AND n.type = :type")
    List<Notification> findByDeviceIdAndType(@Param("deviceId") UUID deviceId, @Param("type") NotificationType type);
    
    @Query("SELECT COUNT(DISTINCT n) FROM Notification n JOIN n.devices d WHERE d.id = :deviceId")
    long countByDeviceId(@Param("deviceId") UUID deviceId);
    
    @Query("SELECT COUNT(DISTINCT n) FROM Notification n JOIN n.devices d WHERE d.id = :deviceId AND n.read = false")
    long countUnreadByDeviceId(@Param("deviceId") UUID deviceId);
    
    @Query("SELECT DISTINCT n FROM Notification n JOIN n.devices d WHERE d.id IN :deviceIds " +
           "GROUP BY n.id HAVING COUNT(DISTINCT d.id) = :deviceCount")
    List<Notification> findCommonNotifications(
            @Param("deviceIds") List<UUID> deviceIds,
            @Param("deviceCount") long deviceCount);
    
    @Modifying
    @Transactional
    @Query(value = "DELETE FROM notification_triggers WHERE device_id = CAST(:deviceId AS UUID)", nativeQuery = true)
    void deleteAssociationsByDeviceId(@Param("deviceId") UUID deviceId);
    
    // ========== Recherches avancées ==========
    
    List<Notification> findByCreatedAtBetween(OffsetDateTime startDate, OffsetDateTime endDate);
    
    @Query("SELECT n FROM Notification n WHERE n.createdAt >= :since")
    List<Notification> findRecentNotifications(@Param("since") OffsetDateTime since);
    
    List<Notification> findTop10ByOrderByCreatedAtDesc();
    
    List<Notification> findByTypeAndReadFalse(NotificationType type);
    
    @Modifying
    @Transactional
    void deleteByCreatedAtBefore(OffsetDateTime date);
    
    @Modifying
    @Transactional
    void deleteByType(NotificationType type);
    
    // ========== Statistiques et rapports ==========
    
    @Query("SELECT n.type, COUNT(n) FROM Notification n GROUP BY n.type")
    List<Object[]> countNotificationsByType();
    
    @Query("SELECT n.read, COUNT(n) FROM Notification n GROUP BY n.read")
    List<Object[]> countNotificationsByReadStatus();
    
    @Query("SELECT DATE(n.createdAt), COUNT(n), " +
           "SUM(CASE WHEN n.read = true THEN 1 ELSE 0 END) as read_count, " +
           "SUM(CASE WHEN n.read = false THEN 1 ELSE 0 END) as unread_count " +
           "FROM Notification n " +
           "WHERE n.createdAt BETWEEN :startDate AND :endDate " +
           "GROUP BY DATE(n.createdAt) " +
           "ORDER BY DATE(n.createdAt) DESC")
    List<Object[]> getDailyNotificationStats(
            @Param("startDate") OffsetDateTime startDate,
            @Param("endDate") OffsetDateTime endDate);
    
    @Query("SELECT n.type, " +
           "COUNT(n) as total, " +
           "SUM(CASE WHEN n.read = true THEN 1 ELSE 0 END) as read_count, " +
           "(SUM(CASE WHEN n.read = true THEN 1 ELSE 0 END) * 100.0 / COUNT(n)) as read_percentage " +
           "FROM Notification n " +
           "GROUP BY n.type")
    List<Object[]> getReadPercentageByType();
    
    // Fix #3: LIMIT → nativeQuery
    @Query(value = "SELECT d.id, d.name, COUNT(d.id) as notification_count " +
           "FROM notifications n " +
           "JOIN notification_triggers nt ON n.id = nt.notification_id " +
           "JOIN devices d ON nt.device_id = d.id " +
           "GROUP BY d.id, d.name " +
           "ORDER BY notification_count DESC " +
           "LIMIT 1", nativeQuery = true)
    Optional<Object[]> findMostNotifiedDevice();
    
    // Fix #3: LIMIT → nativeQuery
    @Query(value = "SELECT n.type, n.message, COUNT(*) as occurrence_count " +
           "FROM notifications n " +
           "GROUP BY n.type, n.message " +
           "ORDER BY occurrence_count DESC " +
           "LIMIT :limit", nativeQuery = true)
    List<Object[]> findTopNotifications(@Param("limit") int limit);
    
    // ========== Requêtes avec projections ==========
    
    @Query("SELECT n.id, n.message, n.type, n.read FROM Notification n WHERE n.read = false")
    List<Object[]> getUnreadNotificationSummaries();
    
    @Query("SELECT d.id FROM Notification n JOIN n.devices d WHERE n.id = :notificationId")
    List<UUID> getDeviceIdsByNotificationId(@Param("notificationId") UUID notificationId);
    
    @Query("SELECT COUNT(n) > 0 FROM Notification n JOIN n.devices d " +
           "WHERE n.id = :notificationId AND d.id = :deviceId")
    boolean isNotificationAssociatedWithDevice(
            @Param("notificationId") UUID notificationId,
            @Param("deviceId") UUID deviceId);
    
    // ========== Gestion en masse ==========
    
    @Modifying
    @Transactional
    @Query("DELETE FROM Notification n WHERE n.read = true AND n.type = :type")
    int deleteReadNotificationsByType(@Param("type") NotificationType type);
    
    @Modifying
    @Transactional
    @Query(value = "INSERT INTO notifications_archive SELECT * FROM notifications " +
           "WHERE created_at < :cutoffDate", nativeQuery = true)
    int archiveOldNotifications(@Param("cutoffDate") OffsetDateTime cutoffDate);
    
    @Modifying
    @Transactional
    @Query("UPDATE Notification n SET n.type = :newType WHERE n.type = :oldType")
    int bulkUpdateNotificationType(
            @Param("oldType") NotificationType oldType,
            @Param("newType") NotificationType newType);
    
    // ========== Alertes et monitoring ==========
    
    @Query("SELECT n FROM Notification n WHERE n.read = false " +
           "AND n.type IN :urgentTypes " +
           "AND n.createdAt < :timeout")
    List<Notification> findUrgentUnreadNotifications(
            @Param("urgentTypes") List<NotificationType> urgentTypes,
            @Param("timeout") OffsetDateTime timeout);
    
    @Query("SELECT COUNT(n) > 0 FROM Notification n " +
           "WHERE n.message = :message " +
           "AND n.type = :type " +
           "AND n.createdAt > :since")
    boolean existsSimilarRecentNotification(
            @Param("message") String message,
            @Param("type") NotificationType type,
            @Param("since") OffsetDateTime since);
}