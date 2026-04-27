package com.familytracker.controller;

import com.familytracker.entity.Notification;
import com.familytracker.enums.NotificationType;
import com.familytracker.exception.ResourceNotFoundException;
import com.familytracker.service.NotificationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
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

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@Tag(name = "Notification Controller", description = "Gestion des notifications")
public class NotificationController {

    private final NotificationService notificationService;

    // ========== Opérations CRUD de base ==========

    @PostMapping
    @Operation(summary = "Créer une notification", description = "Crée une nouvelle notification")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Notification créée avec succès"),
        @ApiResponse(responseCode = "400", description = "Données invalides")
    })
    public ResponseEntity<Notification> createNotification(@Valid @RequestBody Notification notification) {
        Notification createdNotification = notificationService.createNotification(notification);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdNotification);
    }

    @PostMapping("/device/{deviceId}")
    @Operation(summary = "Créer une notification pour un appareil", description = "Crée une notification pour un appareil spécifique")
    public ResponseEntity<Notification> createNotificationForDevice(
            @PathVariable UUID deviceId,
            @RequestParam String message,
            @RequestParam NotificationType type) {
        Notification notification = notificationService.createNotificationForDevice(message, type, deviceId);
        return ResponseEntity.status(HttpStatus.CREATED).body(notification);
    }

    @PostMapping("/devices")
    @Operation(summary = "Créer une notification pour plusieurs appareils", description = "Crée une notification pour une liste d'appareils")
    public ResponseEntity<Notification> createNotificationForDevices(
            @RequestParam String message,
            @RequestParam NotificationType type,
            @RequestBody List<UUID> deviceIds) {
        Notification notification = notificationService.createNotificationForDevices(message, type, deviceIds);
        return ResponseEntity.status(HttpStatus.CREATED).body(notification);
    }

    @PostMapping("/user/{userId}")
    @Operation(summary = "Créer une notification pour tous les appareils d'un utilisateur", 
               description = "Crée une notification pour tous les appareils d'un utilisateur")
    public ResponseEntity<Notification> createNotificationForUserDevices(
            @PathVariable String userId,
            @RequestParam String message,
            @RequestParam NotificationType type) {
        Notification notification = notificationService.createNotificationForUserDevices(message, type, userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(notification);
    }

    @PostMapping("/deduplicate")
    @Operation(summary = "Créer une notification sans doublon", description = "Crée une notification uniquement si aucune similaire n'existe récemment")
    public ResponseEntity<Notification> createNotificationIfNotDuplicate(
            @RequestParam String message,
            @RequestParam NotificationType type,
            @RequestParam UUID deviceId,
            @RequestParam(defaultValue = "24") int hoursWindow) {
        Optional<Notification> notification = notificationService.createNotificationIfNotDuplicate(
                message, type, deviceId, hoursWindow);
        return notification.map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(HttpStatus.CONFLICT).build());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Récupérer une notification par ID", description = "Retourne les détails d'une notification spécifique")
    public ResponseEntity<Notification> getNotificationById(@PathVariable UUID id) {
        Notification notification = notificationService.getNotificationById(id);
        return ResponseEntity.ok(notification);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Mettre à jour une notification", description = "Met à jour les informations d'une notification existante")
    public ResponseEntity<Notification> updateNotification(
            @PathVariable UUID id,
            @Valid @RequestBody Notification notification) {
        Notification updatedNotification = notificationService.updateNotification(id, notification);
        return ResponseEntity.ok(updatedNotification);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Supprimer une notification", description = "Supprime une notification")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public ResponseEntity<Void> deleteNotification(@PathVariable UUID id) {
        notificationService.deleteNotification(id);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/type/{type}")
    @Operation(summary = "Supprimer les notifications par type", description = "Supprime toutes les notifications d'un type spécifique")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public ResponseEntity<Void> deleteNotificationsByType(@PathVariable NotificationType type) {
        notificationService.deleteNotificationsByType(type);
        return ResponseEntity.noContent().build();
    }

    // ========== Gestion de la lecture ==========

    @PatchMapping("/{id}/read")
    @Operation(summary = "Marquer une notification comme lue", description = "Marque une notification spécifique comme lue")
    public ResponseEntity<Void> markAsRead(@PathVariable UUID id) {
        notificationService.markAsRead(id);
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/read/all")
    @Operation(summary = "Marquer toutes les notifications comme lues", description = "Marque toutes les notifications comme lues")
    public ResponseEntity<Integer> markAllAsRead() {
        int count = notificationService.markAllAsRead();
        return ResponseEntity.ok(count);
    }

    @PatchMapping("/read/type/{type}")
    @Operation(summary = "Marquer les notifications d'un type comme lues", description = "Marque toutes les notifications d'un type spécifique comme lues")
    public ResponseEntity<Integer> markAsReadByType(@PathVariable NotificationType type) {
        int count = notificationService.markAsReadByType(type);
        return ResponseEntity.ok(count);
    }

    @PatchMapping("/read/device/{deviceId}")
    @Operation(summary = "Marquer les notifications d'un appareil comme lues", description = "Marque toutes les notifications d'un appareil comme lues")
    public ResponseEntity<Void> markAllAsReadForDevice(@PathVariable UUID deviceId) {
        notificationService.markAllAsReadForDevice(deviceId);
        return ResponseEntity.ok().build();
    }

    // ========== Recherches ==========

    @GetMapping("/unread")
    @Operation(summary = "Notifications non lues", description = "Retourne toutes les notifications non lues")
    public ResponseEntity<List<Notification>> getUnreadNotifications() {
        List<Notification> notifications = notificationService.getUnreadNotifications();
        return ResponseEntity.ok(notifications);
    }

    @GetMapping("/read")
    @Operation(summary = "Notifications lues", description = "Retourne toutes les notifications lues")
    public ResponseEntity<List<Notification>> getReadNotifications() {
        List<Notification> notifications = notificationService.getReadNotifications();
        return ResponseEntity.ok(notifications);
    }

    @GetMapping("/type/{type}")
    @Operation(summary = "Notifications par type", description = "Retourne les notifications d'un type spécifique")
    public ResponseEntity<List<Notification>> getNotificationsByType(@PathVariable NotificationType type) {
        List<Notification> notifications = notificationService.getNotificationsByType(type);
        return ResponseEntity.ok(notifications);
    }

    @GetMapping("/type/{type}/paged")
    @Operation(summary = "Notifications par type avec pagination", description = "Retourne une page de notifications d'un type spécifique")
    public ResponseEntity<Page<Notification>> getNotificationsByType(
            @PathVariable NotificationType type,
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        Page<Notification> notifications = notificationService.getNotificationsByType(type, pageable);
        return ResponseEntity.ok(notifications);
    }

    @GetMapping("/type/{type}/unread")
    @Operation(summary = "Notifications non lues par type", description = "Retourne les notifications non lues d'un type spécifique")
    public ResponseEntity<List<Notification>> getUnreadNotificationsByType(@PathVariable NotificationType type) {
        List<Notification> notifications = notificationService.getUnreadNotificationsByType(type);
        return ResponseEntity.ok(notifications);
    }

    @GetMapping("/search")
    @Operation(summary = "Rechercher des notifications", description = "Recherche des notifications par mot-clé dans le message")
    public ResponseEntity<List<Notification>> searchNotificationsByKeyword(@RequestParam String keyword) {
        List<Notification> notifications = notificationService.searchNotificationsByKeyword(keyword);
        return ResponseEntity.ok(notifications);
    }

    @GetMapping("/count/unread")
    @Operation(summary = "Compter les notifications non lues", description = "Retourne le nombre total de notifications non lues")
    public ResponseEntity<Long> countUnreadNotifications() {
        long count = notificationService.countUnreadNotifications();
        return ResponseEntity.ok(count);
    }

    @GetMapping("/type/{type}/count/unread")
    @Operation(summary = "Compter les notifications non lues par type", description = "Retourne le nombre de notifications non lues pour un type spécifique")
    public ResponseEntity<Long> countUnreadNotificationsByType(@PathVariable NotificationType type) {
        long count = notificationService.countUnreadNotificationsByType(type);
        return ResponseEntity.ok(count);
    }

    // ========== Recherches par appareil ==========

    @GetMapping("/device/{deviceId}")
    @Operation(summary = "Notifications d'un appareil", description = "Retourne toutes les notifications d'un appareil spécifique")
    public ResponseEntity<List<Notification>> getNotificationsByDeviceId(@PathVariable UUID deviceId) {
        List<Notification> notifications = notificationService.getNotificationsByDeviceId(deviceId);
        return ResponseEntity.ok(notifications);
    }

    @GetMapping("/device/{deviceId}/paged")
    @Operation(summary = "Notifications d'un appareil avec pagination", description = "Retourne une page de notifications pour un appareil")
    public ResponseEntity<Page<Notification>> getNotificationsByDeviceId(
            @PathVariable UUID deviceId,
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        Page<Notification> notifications = notificationService.getNotificationsByDeviceId(deviceId, pageable);
        return ResponseEntity.ok(notifications);
    }

    @GetMapping("/device/{deviceId}/unread")
    @Operation(summary = "Notifications non lues d'un appareil", description = "Retourne les notifications non lues d'un appareil spécifique")
    public ResponseEntity<List<Notification>> getUnreadNotificationsByDeviceId(@PathVariable UUID deviceId) {
        List<Notification> notifications = notificationService.getUnreadNotificationsByDeviceId(deviceId);
        return ResponseEntity.ok(notifications);
    }

    @GetMapping("/device/{deviceId}/type/{type}")
    @Operation(summary = "Notifications d'un appareil par type", description = "Retourne les notifications d'un appareil pour un type spécifique")
    public ResponseEntity<List<Notification>> getNotificationsByDeviceIdAndType(
            @PathVariable UUID deviceId,
            @PathVariable NotificationType type) {
        List<Notification> notifications = notificationService.getNotificationsByDeviceIdAndType(deviceId, type);
        return ResponseEntity.ok(notifications);
    }

    @GetMapping("/device/{deviceId}/count")
    @Operation(summary = "Compter les notifications d'un appareil", description = "Retourne le nombre total de notifications pour un appareil")
    public ResponseEntity<Long> countNotificationsByDeviceId(@PathVariable UUID deviceId) {
        long count = notificationService.countNotificationsByDeviceId(deviceId);
        return ResponseEntity.ok(count);
    }

    @GetMapping("/device/{deviceId}/count/unread")
    @Operation(summary = "Compter les notifications non lues d'un appareil", description = "Retourne le nombre de notifications non lues pour un appareil")
    public ResponseEntity<Long> countUnreadNotificationsByDeviceId(@PathVariable UUID deviceId) {
        long count = notificationService.countUnreadNotificationsByDeviceId(deviceId);
        return ResponseEntity.ok(count);
    }

    @GetMapping("/device/{deviceId}/has-unread")
    @Operation(summary = "Vérifier les notifications non lues", description = "Vérifie si un appareil a des notifications non lues")
    public ResponseEntity<Boolean> hasUnreadNotifications(@PathVariable UUID deviceId) {
        boolean hasUnread = notificationService.hasUnreadNotifications(deviceId);
        return ResponseEntity.ok(hasUnread);
    }

    @PostMapping("/common")
    @Operation(summary = "Notifications communes", description = "Trouve les notifications communes à plusieurs appareils")
    public ResponseEntity<List<Notification>> getCommonNotifications(@RequestBody List<UUID> deviceIds) {
        List<Notification> notifications = notificationService.getCommonNotifications(deviceIds);
        return ResponseEntity.ok(notifications);
    }

    // ========== Recherches temporelles ==========

    @GetMapping("/between")
    @Operation(summary = "Notifications entre deux dates", description = "Retourne les notifications entre deux dates")
    public ResponseEntity<List<Notification>> getNotificationsBetweenDates(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime endDate) {
        List<Notification> notifications = notificationService.getNotificationsBetweenDates(startDate, endDate);
        return ResponseEntity.ok(notifications);
    }

    @GetMapping("/recent")
    @Operation(summary = "Notifications récentes", description = "Retourne les notifications des derniers X jours")
    public ResponseEntity<List<Notification>> getRecentNotifications(@RequestParam(defaultValue = "7") int days) {
        List<Notification> notifications = notificationService.getRecentNotifications(days);
        return ResponseEntity.ok(notifications);
    }

    @GetMapping("/top10")
    @Operation(summary = "Top 10 des notifications récentes", description = "Retourne les 10 notifications les plus récentes")
    public ResponseEntity<List<Notification>> getTop10RecentNotifications() {
        List<Notification> notifications = notificationService.getTop10RecentNotifications();
        return ResponseEntity.ok(notifications);
    }

    @GetMapping("/urgent")
    @Operation(summary = "Notifications urgentes non lues", description = "Retourne les notifications urgentes non lues")
    public ResponseEntity<List<Notification>> getUrgentUnreadNotifications(
            @RequestParam(defaultValue = "24") int hoursThreshold) {
        List<Notification> notifications = notificationService.getUrgentUnreadNotifications(hoursThreshold);
        return ResponseEntity.ok(notifications);
    }

    // ========== Gestion des associations ==========

    @PostMapping("/{notificationId}/device/{deviceId}")
    @Operation(summary = "Ajouter un appareil à une notification", description = "Associe un appareil à une notification existante")
    public ResponseEntity<Void> addDeviceToNotification(
            @PathVariable UUID notificationId,
            @PathVariable UUID deviceId) {
        notificationService.addDeviceToNotification(notificationId, deviceId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{notificationId}/device/{deviceId}")
    @Operation(summary = "Supprimer un appareil d'une notification", description = "Dissocie un appareil d'une notification")
    public ResponseEntity<Void> removeDeviceFromNotification(
            @PathVariable UUID notificationId,
            @PathVariable UUID deviceId) {
        notificationService.removeDeviceFromNotification(notificationId, deviceId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/device/{deviceId}/associations")
    @Operation(summary = "Supprimer toutes les associations d'un appareil", description = "Supprime toutes les associations de notifications pour un appareil")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public ResponseEntity<Void> deleteAllAssociationsByDeviceId(@PathVariable UUID deviceId) {
        notificationService.deleteAllAssociationsByDeviceId(deviceId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{notificationId}/device/{deviceId}/associated")
    @Operation(summary = "Vérifier l'association", description = "Vérifie si une notification est associée à un appareil")
    public ResponseEntity<Boolean> isNotificationAssociatedWithDevice(
            @PathVariable UUID notificationId,
            @PathVariable UUID deviceId) {
        boolean isAssociated = notificationService.isNotificationAssociatedWithDevice(notificationId, deviceId);
        return ResponseEntity.ok(isAssociated);
    }

    @GetMapping("/{notificationId}/devices")
    @Operation(summary = "Appareils d'une notification", description = "Retourne les IDs des appareils associés à une notification")
    public ResponseEntity<List<UUID>> getDeviceIdsByNotificationId(@PathVariable UUID notificationId) {
        List<UUID> deviceIds = notificationService.getDeviceIdsByNotificationId(notificationId);
        return ResponseEntity.ok(deviceIds);
    }

    // ========== Maintenance et nettoyage ==========

    @DeleteMapping("/cleanup/old")
    @Operation(summary = "Supprimer les anciennes notifications", description = "Supprime les notifications plus anciennes que X jours")
    public ResponseEntity<Integer> deleteOldNotifications(@RequestParam(defaultValue = "30") int retentionDays) {
        int deletedCount = notificationService.deleteOldNotifications(retentionDays);
        return ResponseEntity.ok(deletedCount);
    }

    @DeleteMapping("/cleanup/read/{type}")
    @Operation(summary = "Supprimer les notifications lues par type", description = "Supprime les notifications lues d'un type spécifique")
    public ResponseEntity<Integer> deleteReadNotificationsByType(@PathVariable NotificationType type) {
        int deletedCount = notificationService.deleteReadNotificationsByType(type);
        return ResponseEntity.ok(deletedCount);
    }

    @PostMapping("/archive")
    @Operation(summary = "Archiver les anciennes notifications", description = "Archive les notifications plus anciennes que X jours")
    public ResponseEntity<Integer> archiveOldNotifications(@RequestParam(defaultValue = "90") int retentionDays) {
        int archivedCount = notificationService.archiveOldNotifications(retentionDays);
        return ResponseEntity.ok(archivedCount);
    }

    @DeleteMapping("/cleanup/duplicates")
    @Operation(summary = "Nettoyer les doublons", description = "Nettoie les notifications dupliquées")
    public ResponseEntity<Integer> cleanupDuplicateNotifications(@RequestParam(defaultValue = "24") int hoursWindow) {
        int deletedCount = notificationService.cleanupDuplicateNotifications(hoursWindow);
        return ResponseEntity.ok(deletedCount);
    }

    // ========== Statistiques et rapports ==========

    @GetMapping("/statistics/by-type")
    @Operation(summary = "Statistiques par type", description = "Retourne le nombre de notifications par type")
    public ResponseEntity<Map<NotificationType, Long>> getNotificationCountByType() {
        Map<NotificationType, Long> stats = notificationService.getNotificationCountByType();
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/statistics/by-read-status")
    @Operation(summary = "Statistiques par statut de lecture", description = "Retourne le nombre de notifications lues vs non lues")
    public ResponseEntity<Map<Boolean, Long>> getReadStatusStats() {
        Map<Boolean, Long> stats = notificationService.getReadStatusStats();
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/statistics/daily")
    @Operation(summary = "Statistiques quotidiennes", description = "Retourne les statistiques quotidiennes sur une période")
    public ResponseEntity<List<NotificationService.DailyNotificationStats>> getDailyStats(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) OffsetDateTime endDate) {
        List<NotificationService.DailyNotificationStats> stats = notificationService.getDailyStats(startDate, endDate);
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/statistics/read-percentage")
    @Operation(summary = "Pourcentage de lecture par type", description = "Retourne le pourcentage de notifications lues par type")
    public ResponseEntity<List<NotificationService.ReadPercentageByType>> getReadPercentageByType() {
        List<NotificationService.ReadPercentageByType> stats = notificationService.getReadPercentageByType();
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/statistics/most-notified-device")
    @Operation(summary = "Appareil le plus notifié", description = "Retourne l'appareil qui a reçu le plus de notifications")
    public ResponseEntity<NotificationService.MostNotifiedDevice> getMostNotifiedDevice() {
        Optional<NotificationService.MostNotifiedDevice> result = notificationService.getMostNotifiedDevice();
        return result.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/statistics/top-notifications")
    @Operation(summary = "Top notifications", description = "Retourne les notifications les plus fréquentes")
    public ResponseEntity<List<NotificationService.TopNotification>> getTopNotifications(
            @RequestParam(defaultValue = "10") @Min(1) int limit) {
        List<NotificationService.TopNotification> topNotifications = notificationService.getTopNotifications(limit);
        return ResponseEntity.ok(topNotifications);
    }

    @GetMapping("/statistics/unread-summaries")
    @Operation(summary = "Résumés des notifications non lues", description = "Retourne des résumés simplifiés des notifications non lues")
    public ResponseEntity<List<NotificationService.UnreadNotificationSummary>> getUnreadNotificationSummaries() {
        List<NotificationService.UnreadNotificationSummary> summaries = notificationService.getUnreadNotificationSummaries();
        return ResponseEntity.ok(summaries);
    }

    @GetMapping("/statistics/complete")
    @Operation(summary = "Statistiques complètes", description = "Retourne des statistiques détaillées sur toutes les notifications")
    public ResponseEntity<NotificationService.NotificationStatistics> getCompleteStatistics() {
        NotificationService.NotificationStatistics statistics = notificationService.getCompleteStatistics();
        return ResponseEntity.ok(statistics);
    }

    // ========== Prévention des doublons ==========

    @GetMapping("/exists-similar")
    @Operation(summary = "Vérifier l'existence d'une notification similaire", description = "Vérifie si une notification similaire existe récemment")
    public ResponseEntity<Boolean> existsSimilarRecentNotification(
            @RequestParam String message,
            @RequestParam NotificationType type,
            @RequestParam(defaultValue = "24") int hoursWindow) {
        boolean exists = notificationService.existsSimilarRecentNotification(message, type, hoursWindow);
        return ResponseEntity.ok(exists);
    }

    // ========== Endpoints utilitaires ==========

    @GetMapping("/health")
    @Operation(summary = "Vérifier la santé du service", description = "Endpoint de vérification")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Notification Service is running");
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