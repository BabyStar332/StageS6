package com.familytracker.service;

import com.familytracker.entity.Device;
import com.familytracker.entity.Notification;
import com.familytracker.enums.NotificationType;
import com.familytracker.exception.ResourceNotFoundException;
import com.familytracker.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final DeviceService deviceService;

    // ========== Opérations CRUD de base ==========

    @Transactional
    public Notification createNotification(Notification notification) {
        log.info("Création d'une nouvelle notification: {}", notification.getMessage());
        
        if (notification.getMessage() == null || notification.getMessage().trim().isEmpty()) {
            throw new IllegalArgumentException("Le message de la notification ne peut pas être vide");
        }
        
        if (notification.getRead() == null) {
            notification.setRead(false);
        }
        
        return notificationRepository.save(notification);
    }

    @Transactional
    public Notification createNotificationForDevice(String message, NotificationType type, UUID deviceId) {
        log.info("Création d'une notification pour l'appareil ID: {}", deviceId);
        
        Device device = deviceService.getDeviceById(deviceId);
        Notification notification = new Notification(message, type);
        notification.getDevices().add(device);
        
        return createNotification(notification);
    }

    @Transactional
    public Notification createNotificationForDevices(String message, NotificationType type, List<UUID> deviceIds) {
        log.info("Création d'une notification pour {} appareil(s)", deviceIds.size());
        
        Notification notification = new Notification(message, type);
        
        for (UUID deviceId : deviceIds) {
            Device device = deviceService.getDeviceById(deviceId);
            notification.getDevices().add(device);
        }
        
        return createNotification(notification);
    }

    @Transactional
    public Notification createNotificationForUserDevices(String message, NotificationType type, String userId) {
        log.info("Création d'une notification pour tous les appareils de l'utilisateur: {}", userId);
        
        List<Device> devices = deviceService.getDevicesByUserId(userId);
        if (devices.isEmpty()) {
            throw new IllegalArgumentException("Aucun appareil trouvé pour l'utilisateur: " + userId);
        }
        
        Notification notification = new Notification(message, type);
        notification.getDevices().addAll(devices);
        
        return createNotification(notification);
    }

    public Notification getNotificationById(UUID id) {
        log.debug("Recherche de la notification avec l'ID: {}", id);
        return notificationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Notification non trouvée avec l'ID: " + id));
    }

    @Transactional
    public Notification updateNotification(UUID id, Notification updatedNotification) {
        log.info("Mise à jour de la notification avec l'ID: {}", id);
        
        Notification existingNotification = getNotificationById(id);
        
        if (updatedNotification.getMessage() != null && !updatedNotification.getMessage().trim().isEmpty()) {
            existingNotification.setMessage(updatedNotification.getMessage());
        }
        
        if (updatedNotification.getType() != null) {
            existingNotification.setType(updatedNotification.getType());
        }
        
        return notificationRepository.save(existingNotification);
    }

    @Transactional
    public void deleteNotification(UUID id) {
        log.info("Suppression de la notification avec l'ID: {}", id);
        Notification notification = getNotificationById(id);
        notificationRepository.delete(notification);
    }

    @Transactional
    public void deleteNotificationsByType(NotificationType type) {
        log.info("Suppression de toutes les notifications de type: {}", type);
        notificationRepository.deleteByType(type);
    }

    // ========== Gestion de la lecture ==========

    @Transactional
    public void markAsRead(UUID notificationId) {
        log.debug("Marquage de la notification {} comme lue", notificationId);
        int updated = notificationRepository.markAsReadById(notificationId);
        if (updated == 0) {
            throw new ResourceNotFoundException("Notification non trouvée avec l'ID: " + notificationId);
        }
    }

    @Transactional
    public int markAllAsRead() {
        log.info("Marquage de toutes les notifications comme lues");
        return notificationRepository.markAllAsRead();
    }

    @Transactional
    public int markAsReadByType(NotificationType type) {
        log.info("Marquage des notifications de type {} comme lues", type);
        return notificationRepository.markAsReadByType(type);
    }

    @Transactional
    public void markAllAsReadForDevice(UUID deviceId) {
        log.info("Marquage de toutes les notifications de l'appareil {} comme lues", deviceId);
        List<Notification> unreadNotifications = getUnreadNotificationsByDeviceId(deviceId);
        for (Notification notification : unreadNotifications) {
            notification.markAsRead();
            notificationRepository.save(notification);
        }
    }

    // ========== Recherches ==========

    public List<Notification> getUnreadNotifications() {
        return notificationRepository.findByReadFalse();
    }

    public List<Notification> getReadNotifications() {
        return notificationRepository.findByReadTrue();
    }

    public List<Notification> getNotificationsByType(NotificationType type) {
        return notificationRepository.findByType(type);
    }

    public Page<Notification> getNotificationsByType(NotificationType type, Pageable pageable) {
        return notificationRepository.findByType(type, pageable);
    }

    public List<Notification> getUnreadNotificationsByType(NotificationType type) {
        return notificationRepository.findByReadFalseAndType(type);
    }

    public long countUnreadNotifications() {
        return notificationRepository.countByReadFalse();
    }

    public long countUnreadNotificationsByType(NotificationType type) {
        return notificationRepository.countByReadFalseAndType(type);
    }

    public List<Notification> searchNotificationsByKeyword(String keyword) {
        return notificationRepository.findByMessageContainingIgnoreCase(keyword);
    }

    // ========== Recherches par appareil ==========

    public List<Notification> getNotificationsByDeviceId(UUID deviceId) {
        log.debug("Recherche des notifications pour l'appareil ID: {}", deviceId);
        return notificationRepository.findByDeviceId(deviceId);
    }

    public Page<Notification> getNotificationsByDeviceId(UUID deviceId, Pageable pageable) {
        log.debug("Recherche paginée des notifications pour l'appareil ID: {}", deviceId);
        return notificationRepository.findByDeviceId(deviceId, pageable);
    }

    public List<Notification> getUnreadNotificationsByDeviceId(UUID deviceId) {
        log.debug("Recherche des notifications non lues pour l'appareil ID: {}", deviceId);
        return notificationRepository.findUnreadByDeviceId(deviceId);
    }

    public List<Notification> getNotificationsByDeviceIdAndType(UUID deviceId, NotificationType type) {
        log.debug("Recherche des notifications de type {} pour l'appareil ID: {}", type, deviceId);
        return notificationRepository.findByDeviceIdAndType(deviceId, type);
    }

    public long countNotificationsByDeviceId(UUID deviceId) {
        return notificationRepository.countByDeviceId(deviceId);
    }

    public long countUnreadNotificationsByDeviceId(UUID deviceId) {
        return notificationRepository.countUnreadByDeviceId(deviceId);
    }

    public boolean hasUnreadNotifications(UUID deviceId) {
        return countUnreadNotificationsByDeviceId(deviceId) > 0;
    }

    public List<Notification> getCommonNotifications(List<UUID> deviceIds) {
        log.debug("Recherche des notifications communes aux appareils: {}", deviceIds);
        if (deviceIds == null || deviceIds.isEmpty()) {
            return Collections.emptyList();
        }
        return notificationRepository.findCommonNotifications(deviceIds, deviceIds.size());
    }

    // ========== Recherches temporelles ==========

    public List<Notification> getNotificationsBetweenDates(OffsetDateTime startDate, OffsetDateTime endDate) {
        validateDateRange(startDate, endDate);
        return notificationRepository.findByCreatedAtBetween(startDate, endDate);
    }

    public List<Notification> getRecentNotifications(int days) {
        OffsetDateTime since = OffsetDateTime.now().minusDays(days);
        return notificationRepository.findRecentNotifications(since);
    }

    public List<Notification> getTop10RecentNotifications() {
        return notificationRepository.findTop10ByOrderByCreatedAtDesc();
    }

    public List<Notification> getUrgentUnreadNotifications(int hoursThreshold) {
        List<NotificationType> urgentTypes = Arrays.asList(
                NotificationType.OUT_OF_CIRCLE,
                NotificationType.LOW_BATTERY,
                NotificationType.PHONE_OFF
        );
        OffsetDateTime timeout = OffsetDateTime.now().minusHours(hoursThreshold);
        return notificationRepository.findUrgentUnreadNotifications(urgentTypes, timeout);
    }

    // ========== Gestion des associations ==========

    @Transactional
    public void addDeviceToNotification(UUID notificationId, UUID deviceId) {
        log.debug("Ajout de l'appareil {} à la notification {}", deviceId, notificationId);
        
        Notification notification = getNotificationById(notificationId);
        Device device = deviceService.getDeviceById(deviceId);
        
        if (!notification.getDevices().contains(device)) {
            notification.getDevices().add(device);
            notificationRepository.save(notification);
        }
    }

    @Transactional
    public void removeDeviceFromNotification(UUID notificationId, UUID deviceId) {
        log.debug("Suppression de l'appareil {} de la notification {}", deviceId, notificationId);
        
        Notification notification = getNotificationById(notificationId);
        notification.getDevices().removeIf(device -> device.getId().equals(deviceId));
        notificationRepository.save(notification);
    }

    @Transactional
    public void deleteAllAssociationsByDeviceId(UUID deviceId) {
        log.info("Suppression de toutes les associations de notifications pour l'appareil: {}", deviceId);
        notificationRepository.deleteAssociationsByDeviceId(deviceId);
    }

    public boolean isNotificationAssociatedWithDevice(UUID notificationId, UUID deviceId) {
        return notificationRepository.isNotificationAssociatedWithDevice(notificationId, deviceId);
    }

    // ========== Maintenance et nettoyage ==========

    @Transactional
    public int deleteOldNotifications(int retentionDays) {
        log.info("Suppression des notifications plus anciennes que {} jours", retentionDays);
        OffsetDateTime cutoffDate = OffsetDateTime.now().minusDays(retentionDays);
        List<Notification> oldNotifications = notificationRepository.findByCreatedAtBetween(
                OffsetDateTime.MIN, cutoffDate);
        notificationRepository.deleteByCreatedAtBefore(cutoffDate);
        return oldNotifications.size();
    }

    @Transactional
    public int deleteReadNotificationsByType(NotificationType type) {
        log.info("Suppression des notifications lues de type: {}", type);
        return notificationRepository.deleteReadNotificationsByType(type);
    }

    @Transactional
    public int archiveOldNotifications(int retentionDays) {
        log.info("Archivage des notifications plus anciennes que {} jours", retentionDays);
        OffsetDateTime cutoffDate = OffsetDateTime.now().minusDays(retentionDays);
        return notificationRepository.archiveOldNotifications(cutoffDate);
    }

    @Transactional
    public int cleanupDuplicateNotifications(int hoursWindow) {
        log.info("Nettoyage des notifications dupliquées (fenêtre: {} heures)", hoursWindow);
        
        OffsetDateTime since = OffsetDateTime.now().minusHours(hoursWindow);
        List<Notification> recentNotifications = notificationRepository.findRecentNotifications(since);
        
        Map<String, List<Notification>> groupedByMessage = recentNotifications.stream()
                .collect(Collectors.groupingBy(Notification::getMessage));
        
        AtomicInteger deletedCount = new AtomicInteger(0);
        for (List<Notification> duplicates : groupedByMessage.values()) {
            if (duplicates.size() > 1) {
                duplicates.stream()
                        .sorted(Comparator.comparing(Notification::getCreatedAt).reversed())
                        .skip(1)
                        .forEach(notification -> {
                            notificationRepository.delete(notification);
                            deletedCount.incrementAndGet();
                        });
            }
        }
        
        int count = deletedCount.get();
        log.info("{} notifications dupliquées supprimées", count);
        return count;
    }

    // ========== Statistiques et rapports ==========

    public Map<NotificationType, Long> getNotificationCountByType() {
        List<Object[]> results = notificationRepository.countNotificationsByType();
        Map<NotificationType, Long> stats = new HashMap<>();
        
        for (Object[] result : results) {
            stats.put((NotificationType) result[0], ((Number) result[1]).longValue());
        }
        
        return stats;
    }

    public Map<Boolean, Long> getReadStatusStats() {
        List<Object[]> results = notificationRepository.countNotificationsByReadStatus();
        Map<Boolean, Long> stats = new HashMap<>();
        
        for (Object[] result : results) {
            stats.put((Boolean) result[0], ((Number) result[1]).longValue());
        }
        
        return stats;
    }

    public List<DailyNotificationStats> getDailyStats(OffsetDateTime startDate, OffsetDateTime endDate) {
        log.debug("Récupération des statistiques quotidiennes entre {} et {}", startDate, endDate);
        validateDateRange(startDate, endDate);
        
        List<Object[]> results = notificationRepository.getDailyNotificationStats(startDate, endDate);
        
        return results.stream()
                .map(result -> DailyNotificationStats.builder()
                        .date((java.sql.Date) result[0])
                        .totalCount(((Number) result[1]).longValue())
                        .readCount(((Number) result[2]).longValue())
                        .unreadCount(((Number) result[3]).longValue())
                        .build())
                .collect(Collectors.toList());
    }

    public List<ReadPercentageByType> getReadPercentageByType() {
        List<Object[]> results = notificationRepository.getReadPercentageByType();
        
        return results.stream()
                .map(result -> ReadPercentageByType.builder()
                        .type((NotificationType) result[0])
                        .totalNotifications(((Number) result[1]).longValue())
                        .readCount(((Number) result[2]).longValue())
                        .readPercentage(((Number) result[3]).doubleValue())
                        .build())
                .collect(Collectors.toList());
    }

    public Optional<MostNotifiedDevice> getMostNotifiedDevice() {
        Optional<Object[]> result = notificationRepository.findMostNotifiedDevice();
        
        return result.map(obj -> MostNotifiedDevice.builder()
                .deviceId((UUID) obj[0])
                .deviceName((String) obj[1])
                .notificationCount(((Number) obj[2]).longValue())
                .build());
    }

    public List<TopNotification> getTopNotifications(int limit) {
        List<Object[]> results = notificationRepository.findTopNotifications(limit);
        
        return results.stream()
                .map(result -> TopNotification.builder()
                        .type(NotificationType.valueOf((String) result[0]))
                        .message((String) result[1])
                        .occurrenceCount(((Number) result[2]).longValue())
                        .build())
                .collect(Collectors.toList());
    }

    public List<UnreadNotificationSummary> getUnreadNotificationSummaries() {
        List<Object[]> results = notificationRepository.getUnreadNotificationSummaries();
        
        return results.stream()
                .map(result -> UnreadNotificationSummary.builder()
                        .id((UUID) result[0])
                        .message((String) result[1])
                        .type((NotificationType) result[2])
                        .isRead((Boolean) result[3])
                        .build())
                .collect(Collectors.toList());
    }

    public List<UUID> getDeviceIdsByNotificationId(UUID notificationId) {
        return notificationRepository.getDeviceIdsByNotificationId(notificationId);
    }

    public NotificationStatistics getCompleteStatistics() {
        long totalNotifications = notificationRepository.count();
        long unreadCount = notificationRepository.countByReadFalse();
        Map<NotificationType, Long> typeStats = getNotificationCountByType();
        
        return NotificationStatistics.builder()
                .totalNotifications(totalNotifications)
                .unreadNotifications(unreadCount)
                .readNotifications(totalNotifications - unreadCount)
                .notificationsByType(typeStats)
                .build();
    }

    // ========== Prévention des doublons ==========

    public boolean existsSimilarRecentNotification(String message, NotificationType type, int hoursWindow) {
        OffsetDateTime since = OffsetDateTime.now().minusHours(hoursWindow);
        return notificationRepository.existsSimilarRecentNotification(message, type, since);
    }

    @Transactional
    public Optional<Notification> createNotificationIfNotDuplicate(String message, NotificationType type, 
                                                                     UUID deviceId, int hoursWindow) {
        if (existsSimilarRecentNotification(message, type, hoursWindow)) {
            log.debug("Notification similaire ignorée (message: {}, type: {})", message, type);
            return Optional.empty();
        }
        
        return Optional.of(createNotificationForDevice(message, type, deviceId));
    }

    // ========== Méthodes utilitaires privées ==========

    private void validateDateRange(OffsetDateTime startDate, OffsetDateTime endDate) {
        if (startDate == null || endDate == null) {
            throw new IllegalArgumentException("Les dates de début et fin sont obligatoires");
        }
        if (startDate.isAfter(endDate)) {
            throw new IllegalArgumentException("La date de début doit être antérieure à la date de fin");
        }
    }

    // ========== Classes DTO internes ==========

    @lombok.Builder
    @lombok.Getter
    public static class DailyNotificationStats {
        private final java.sql.Date date;
        private final long totalCount;
        private final long readCount;
        private final long unreadCount;
        
        public double getReadPercentage() {
            return totalCount > 0 ? (readCount * 100.0 / totalCount) : 0.0;
        }
    }

    @lombok.Builder
    @lombok.Getter
    public static class ReadPercentageByType {
        private final NotificationType type;
        private final long totalNotifications;
        private final long readCount;
        private final double readPercentage;
    }

    @lombok.Builder
    @lombok.Getter
    public static class MostNotifiedDevice {
        private final UUID deviceId;
        private final String deviceName;
        private final long notificationCount;
    }

    @lombok.Builder
    @lombok.Getter
    public static class TopNotification {
        private final NotificationType type;
        private final String message;
        private final long occurrenceCount;
    }

    @lombok.Builder
    @lombok.Getter
    public static class UnreadNotificationSummary {
        private final UUID id;
        private final String message;
        private final NotificationType type;
        private final boolean isRead;
    }

    @lombok.Builder
    @lombok.Getter
    public static class NotificationStatistics {
        private final long totalNotifications;
        private final long unreadNotifications;
        private final long readNotifications;
        private final Map<NotificationType, Long> notificationsByType;
        
        public double getUnreadPercentage() {
            return totalNotifications > 0 ? (unreadNotifications * 100.0 / totalNotifications) : 0.0;
        }
    }
}