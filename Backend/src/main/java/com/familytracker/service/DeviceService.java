package com.familytracker.service;

import com.familytracker.entity.Device;
import com.familytracker.enums.GPSSignal;
import com.familytracker.exception.ResourceNotFoundException;
import com.familytracker.repository.DeviceRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DeviceService {

    private final DeviceRepository deviceRepository;

    // ========== Opérations CRUD de base ==========

    @Transactional
    public Device createDevice(Device device) {
        log.info("Création d'un nouvel appareil: {}", device.getPhoneReference());
        
        if (deviceRepository.existsByPhoneReference(device.getPhoneReference())) {
            throw new IllegalArgumentException("Un appareil avec cette référence téléphone existe déjà: " + device.getPhoneReference());
        }
        
        device.setOnline(true);
        device.setBatteryLevel(100);
        device.setGpsSignal(GPSSignal.GOOD);
        device.setLastConnection(LocalDateTime.now());
        
        return deviceRepository.save(device);
    }

    public Device getDeviceById(UUID id) {
        log.debug("Recherche de l'appareil avec l'ID: {}", id);
        return deviceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Appareil non trouvé avec l'ID: " + id));
    }

    public Device getDeviceByPhoneReference(String phoneReference) {
        log.debug("Recherche de l'appareil avec la référence: {}", phoneReference);
        return deviceRepository.findByPhoneReference(phoneReference)
                .orElseThrow(() -> new ResourceNotFoundException("Appareil non trouvé avec la référence: " + phoneReference));
    }

    @Transactional
    public Device updateDevice(UUID id, Device updatedDevice) {
        log.info("Mise à jour de l'appareil avec l'ID: {}", id);
        
        Device existingDevice = getDeviceById(id);
        
        if (updatedDevice.getName() != null) {
            existingDevice.setName(updatedDevice.getName());
        }
        
        return deviceRepository.save(existingDevice);
    }

    @Transactional
    public void deleteDevice(UUID id) {
        log.info("Suppression de l'appareil avec l'ID: {}", id);
        Device device = getDeviceById(id);
        deviceRepository.delete(device);
    }

    @Transactional
    public void deleteAllDevicesByUserId(String userId) {
        log.info("Suppression de tous les appareils de l'utilisateur: {}", userId);
        deviceRepository.deleteAllByUserId(userId);
    }

    // ========== Recherches ==========

    public List<Device> getDevicesByUserId(String userId) {
        log.debug("Recherche des appareils de l'utilisateur: {}", userId);
        return deviceRepository.findByUserId(userId);
    }

    public Page<Device> getDevicesByUserId(String userId, Pageable pageable) {
        log.debug("Recherche paginée des appareils de l'utilisateur: {}", userId);
        return deviceRepository.findByUserId(userId, pageable);
    }

    public long countDevicesByUserId(String userId) {
        return deviceRepository.countByUserId(userId);
    }

    public boolean deviceExistsForUser(String userId, UUID deviceId) {
        return deviceRepository.findById(deviceId)
                .map(device -> device.getUserId().equals(userId))
                .orElse(false);
    }

    // ========== Gestion du status en ligne ==========

    @Transactional
    public void updateDeviceConnection(String phoneReference) {
        log.debug("Mise à jour de la connexion pour l'appareil: {}", phoneReference);
        int updatedCount = deviceRepository.updateLastConnection(phoneReference, LocalDateTime.now());
        
        if (updatedCount == 0) {
            throw new ResourceNotFoundException("Appareil non trouvé avec la référence: " + phoneReference);
        }
    }

    @Transactional
    public void updateDeviceOnlineStatus(UUID deviceId, boolean online) {
        log.info("Mise à jour du status en ligne de l'appareil {}: {}", deviceId, online);
        Device device = getDeviceById(deviceId);
        device.setOnline(online);
        
        if (online) {
            device.setLastConnection(LocalDateTime.now());
        }
        
        deviceRepository.save(device);
    }

    @Transactional
    public void updateAllDevicesOnlineStatus(String userId, boolean online) {
        log.info("Mise à jour du status en ligne de tous les appareils de l'utilisateur {}: {}", userId, online);
        deviceRepository.updateOnlineStatusByUserId(userId, online);
    }

    public List<Device> getAllOnlineDevices() {
        return deviceRepository.findByOnlineTrue();
    }

    public List<Device> getOnlineDevicesByUserId(String userId) {
        return deviceRepository.findByUserIdAndOnlineTrue(userId);
    }

    @Transactional
    public void checkAndUpdateTimeoutDevices(int timeoutMinutes) {
        LocalDateTime timeout = LocalDateTime.now().minusMinutes(timeoutMinutes);
        List<Device> timeoutDevices = deviceRepository.findOnlineDevicesWithTimeout(timeout);
        
        if (!timeoutDevices.isEmpty()) {
            log.info("Détection de {} appareils en timeout", timeoutDevices.size());
            timeoutDevices.forEach(device -> {
                device.setOnline(false);
                deviceRepository.save(device);
                log.debug("Appareil {} marqué hors ligne (timeout)", device.getPhoneReference());
            });
        }
    }

    // ========== Gestion de la batterie ==========

    @Transactional
    public void updateBatteryLevel(String phoneReference, int batteryLevel) {
        log.debug("Mise à jour du niveau de batterie pour {}: {}%", phoneReference, batteryLevel);
        
        if (batteryLevel < 0 || batteryLevel > 100) {
            throw new IllegalArgumentException("Le niveau de batterie doit être entre 0 et 100");
        }
        
        int updatedCount = deviceRepository.updateBatteryLevel(phoneReference, batteryLevel);
        
        if (updatedCount == 0) {
            throw new ResourceNotFoundException("Appareil non trouvé avec la référence: " + phoneReference);
        }
        
        if (batteryLevel < 15) {
            Device device = getDeviceByPhoneReference(phoneReference);
            device.setOnline(false);
            deviceRepository.save(device);
            log.warn("Appareil {} désactivé automatiquement (batterie faible: {}%)", phoneReference, batteryLevel);
        }
    }

    public List<Device> getDevicesWithLowBattery(int threshold) {
        log.debug("Recherche des appareils avec batterie < {}%", threshold);
        return deviceRepository.findByBatteryLevelLessThan(threshold);
    }

    // ========== Gestion du signal GPS ==========

    @Transactional
    public void updateGpsSignal(String phoneReference, GPSSignal signal) {
        log.debug("Mise à jour du signal GPS pour {}: {}", phoneReference, signal);
        Device device = getDeviceByPhoneReference(phoneReference);
        device.updateGpsSignal(signal);
        deviceRepository.save(device);
    }

    public List<Device> getDevicesWithWeakGpsSignal() {
        return deviceRepository.findByGpsSignal(GPSSignal.WEAK);
    }

    public List<Device> getDevicesWithLowBatteryAndWeakGps(int batteryThreshold) {
        log.debug("Recherche des appareils avec batterie < {}% et signal GPS faible", batteryThreshold);
        return deviceRepository.findDevicesWithLowBatteryAndWeakGps(batteryThreshold, GPSSignal.WEAK);
    }

    // ========== Statistiques ==========

    public long countOnlineDevicesByUserId(String userId) {
        return deviceRepository.countDevicesByOnlineStatus(userId, true);
    }

    public long countOfflineDevicesByUserId(String userId) {
        return deviceRepository.countDevicesByOnlineStatus(userId, false);
    }

    public DeviceStatistics getDeviceStatistics(String userId) {
        long totalDevices = deviceRepository.countByUserId(userId);
        long onlineDevices = deviceRepository.countDevicesByOnlineStatus(userId, true);
        long offlineDevices = totalDevices - onlineDevices;
        
        List<Device> lowBatteryDevices = deviceRepository.findByBatteryLevelLessThan(20);
        long lowBatteryCount = lowBatteryDevices.stream()
                .filter(device -> device.getUserId().equals(userId))
                .count();
        
        return DeviceStatistics.builder()
                .totalDevices(totalDevices)
                .onlineDevices(onlineDevices)
                .offlineDevices(offlineDevices)
                .lowBatteryDevices(lowBatteryCount)
                .build();
    }

    // ========== Requêtes complexes ==========

    public List<Device> getDevicesWithLatestLocations(String userId) {
        log.debug("Récupération des appareils avec dernières positions pour l'utilisateur: {}", userId);
        return deviceRepository.findDevicesWithLatestLocations(userId);
    }

    @Transactional
    public void cleanupOrphanDevices(List<String> validUserIds) {
        log.info("Nettoyage des appareils orphelins");
        List<Device> allDevices = deviceRepository.findAll();
        
        List<Device> orphanDevices = allDevices.stream()
                .filter(device -> !validUserIds.contains(device.getUserId()))
                .toList();
        
        if (!orphanDevices.isEmpty()) {
            deviceRepository.deleteAll(orphanDevices);
            log.info("Suppression de {} appareils orphelins", orphanDevices.size());
        }
    }

    @Transactional
    public void updateDeviceMetrics(String phoneReference, boolean online, int batteryLevel, GPSSignal gpsSignal) {
        log.debug("Mise à jour complète des métriques pour: {}", phoneReference);
        
        Device device = getDeviceByPhoneReference(phoneReference);
        device.setOnline(online);
        device.setBatteryLevel(batteryLevel);
        device.setGpsSignal(gpsSignal);
        
        if (online) {
            device.setLastConnection(LocalDateTime.now());
        }
        
        deviceRepository.save(device);
    }

    // ========== Classe interne pour les statistiques ==========

    @lombok.Builder
    @lombok.Getter
    public static class DeviceStatistics {
        private final long totalDevices;
        private final long onlineDevices;
        private final long offlineDevices;
        private final long lowBatteryDevices;
        
        public double getOnlinePercentage() {
            return totalDevices > 0 ? (onlineDevices * 100.0 / totalDevices) : 0.0;
        }
    }
}