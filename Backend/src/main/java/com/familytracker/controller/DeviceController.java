package com.familytracker.controller;

import com.familytracker.exception.ResourceNotFoundException;
import com.familytracker.entity.Device;
import com.familytracker.enums.GPSSignal;
import com.familytracker.service.DeviceService;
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

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/devices")
@RequiredArgsConstructor
@Tag(name = "Device Controller", description = "Gestion des appareils")
public class DeviceController {

    private final DeviceService deviceService;

    // ========== Opérations CRUD de base ==========

    @PostMapping
    @Operation(summary = "Créer un appareil", description = "Crée un nouvel appareil dans le système")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Appareil créé avec succès"),
        @ApiResponse(responseCode = "400", description = "Données invalides"),
        @ApiResponse(responseCode = "409", description = "Appareil déjà existant")
    })
    public ResponseEntity<Device> createDevice(@Valid @RequestBody Device device) {
        Device createdDevice = deviceService.createDevice(device);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdDevice);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Récupérer un appareil par ID", description = "Retourne les détails d'un appareil spécifique")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Appareil trouvé"),
        @ApiResponse(responseCode = "404", description = "Appareil non trouvé")
    })
    public ResponseEntity<Device> getDeviceById(@PathVariable UUID id) {
        Device device = deviceService.getDeviceById(id);
        return ResponseEntity.ok(device);
    }

    @GetMapping("/phone/{phoneReference}")
    @Operation(summary = "Récupérer un appareil par référence téléphone", description = "Retourne les détails d'un appareil via sa référence téléphone")
    public ResponseEntity<Device> getDeviceByPhoneReference(@PathVariable String phoneReference) {
        Device device = deviceService.getDeviceByPhoneReference(phoneReference);
        return ResponseEntity.ok(device);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Mettre à jour un appareil", description = "Met à jour les informations d'un appareil existant")
    public ResponseEntity<Device> updateDevice(@PathVariable UUID id, @Valid @RequestBody Device device) {
        Device updatedDevice = deviceService.updateDevice(id, device);
        return ResponseEntity.ok(updatedDevice);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Supprimer un appareil", description = "Supprime un appareil du système")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public ResponseEntity<Void> deleteDevice(@PathVariable UUID id) {
        deviceService.deleteDevice(id);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/user/{userId}")
    @Operation(summary = "Supprimer tous les appareils d'un utilisateur", description = "Supprime tous les appareils associés à un utilisateur")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public ResponseEntity<Void> deleteAllDevicesByUserId(@PathVariable String userId) {
        deviceService.deleteAllDevicesByUserId(userId);
        return ResponseEntity.noContent().build();
    }

    // ========== Recherches ==========

    @GetMapping("/user/{userId}")
    @Operation(summary = "Récupérer les appareils d'un utilisateur", description = "Retourne la liste de tous les appareils d'un utilisateur")
    public ResponseEntity<List<Device>> getDevicesByUserId(@PathVariable String userId) {
        List<Device> devices = deviceService.getDevicesByUserId(userId);
        return ResponseEntity.ok(devices);
    }

    @GetMapping("/user/{userId}/paged")
    @Operation(summary = "Récupérer les appareils d'un utilisateur avec pagination", description = "Retourne une page d'appareils pour un utilisateur")
    public ResponseEntity<Page<Device>> getDevicesByUserId(
            @PathVariable String userId,
            @PageableDefault(size = 20, sort = "name", direction = Sort.Direction.ASC) Pageable pageable) {
        Page<Device> devices = deviceService.getDevicesByUserId(userId, pageable);
        return ResponseEntity.ok(devices);
    }

    @GetMapping("/user/{userId}/count")
    @Operation(summary = "Compter les appareils d'un utilisateur", description = "Retourne le nombre total d'appareils pour un utilisateur")
    public ResponseEntity<Long> countDevicesByUserId(@PathVariable String userId) {
        long count = deviceService.countDevicesByUserId(userId);
        return ResponseEntity.ok(count);
    }

    @GetMapping("/user/{userId}/exists")
    @Operation(summary = "Vérifier l'existence d'un appareil", description = "Vérifie si un appareil existe pour un utilisateur")
    public ResponseEntity<Boolean> deviceExistsForUser(
            @RequestParam UUID deviceId,
            @PathVariable String userId) {
        boolean exists = deviceService.deviceExistsForUser(userId, deviceId);
        return ResponseEntity.ok(exists);
    }

    // ========== Gestion du status en ligne ==========

    @PatchMapping("/{id}/online")
    @Operation(summary = "Mettre à jour le status en ligne", description = "Met à jour le status en ligne d'un appareil")
    public ResponseEntity<Void> updateDeviceOnlineStatus(
            @PathVariable UUID id,
            @RequestParam boolean online) {
        deviceService.updateDeviceOnlineStatus(id, online);
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/phone/{phoneReference}/connection")
    @Operation(summary = "Mettre à jour la connexion", description = "Met à jour la dernière connexion d'un appareil")
    public ResponseEntity<Void> updateDeviceConnection(@PathVariable String phoneReference) {
        deviceService.updateDeviceConnection(phoneReference);
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/user/{userId}/online")
    @Operation(summary = "Mettre à jour le status en ligne de tous les appareils", description = "Met à jour le status en ligne de tous les appareils d'un utilisateur")
    public ResponseEntity<Void> updateAllDevicesOnlineStatus(
            @PathVariable String userId,
            @RequestParam boolean online) {
        deviceService.updateAllDevicesOnlineStatus(userId, online);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/online")
    @Operation(summary = "Récupérer tous les appareils en ligne", description = "Retourne la liste de tous les appareils actuellement en ligne")
    public ResponseEntity<List<Device>> getAllOnlineDevices() {
        List<Device> devices = deviceService.getAllOnlineDevices();
        return ResponseEntity.ok(devices);
    }

    @GetMapping("/user/{userId}/online")
    @Operation(summary = "Récupérer les appareils en ligne d'un utilisateur", description = "Retourne la liste des appareils en ligne pour un utilisateur spécifique")
    public ResponseEntity<List<Device>> getOnlineDevicesByUserId(@PathVariable String userId) {
        List<Device> devices = deviceService.getOnlineDevicesByUserId(userId);
        return ResponseEntity.ok(devices);
    }

    @PostMapping("/check-timeout")
    @Operation(summary = "Vérifier les appareils en timeout", description = "Détecte et met à jour les appareils en timeout")
    public ResponseEntity<Void> checkAndUpdateTimeoutDevices(@RequestParam(defaultValue = "5") int timeoutMinutes) {
        deviceService.checkAndUpdateTimeoutDevices(timeoutMinutes);
        return ResponseEntity.ok().build();
    }

    // ========== Gestion de la batterie ==========

    @PatchMapping("/phone/{phoneReference}/battery")
    @Operation(summary = "Mettre à jour le niveau de batterie", description = "Met à jour le niveau de batterie d'un appareil")
    public ResponseEntity<Void> updateBatteryLevel(
            @PathVariable String phoneReference,
            @RequestParam @Min(0) @Max(100) int batteryLevel) {
        deviceService.updateBatteryLevel(phoneReference, batteryLevel);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/battery/low")
    @Operation(summary = "Récupérer les appareils avec batterie faible", description = "Retourne la liste des appareils ayant un niveau de batterie inférieur au seuil")
    public ResponseEntity<List<Device>> getDevicesWithLowBattery(
            @RequestParam(defaultValue = "20") @Min(0) @Max(100) int threshold) {
        List<Device> devices = deviceService.getDevicesWithLowBattery(threshold);
        return ResponseEntity.ok(devices);
    }

    // ========== Gestion du signal GPS ==========

    @PatchMapping("/phone/{phoneReference}/gps")
    @Operation(summary = "Mettre à jour le signal GPS", description = "Met à jour la qualité du signal GPS d'un appareil")
    public ResponseEntity<Void> updateGpsSignal(
            @PathVariable String phoneReference,
            @RequestParam GPSSignal signal) {
        deviceService.updateGpsSignal(phoneReference, signal);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/gps/weak")
    @Operation(summary = "Récupérer les appareils avec signal GPS faible", description = "Retourne la liste des appareils ayant un signal GPS faible")
    public ResponseEntity<List<Device>> getDevicesWithWeakGpsSignal() {
        List<Device> devices = deviceService.getDevicesWithWeakGpsSignal();
        return ResponseEntity.ok(devices);
    }

    @GetMapping("/gps/battery-low")
    @Operation(summary = "Récupérer les appareils avec batterie faible et signal GPS faible", 
               description = "Retourne la liste des appareils ayant à la fois une batterie faible et un signal GPS faible")
    public ResponseEntity<List<Device>> getDevicesWithLowBatteryAndWeakGps(
            @RequestParam(defaultValue = "20") @Min(0) @Max(100) int batteryThreshold) {
        List<Device> devices = deviceService.getDevicesWithLowBatteryAndWeakGps(batteryThreshold);
        return ResponseEntity.ok(devices);
    }

    // ========== Métriques complètes ==========

    @PutMapping("/phone/{phoneReference}/metrics")
    @Operation(summary = "Mettre à jour toutes les métriques", description = "Met à jour simultanément le status, la batterie et le signal GPS")
    public ResponseEntity<Void> updateDeviceMetrics(
            @PathVariable String phoneReference,
            @RequestParam boolean online,
            @RequestParam @Min(0) @Max(100) int batteryLevel,
            @RequestParam GPSSignal gpsSignal) {
        deviceService.updateDeviceMetrics(phoneReference, online, batteryLevel, gpsSignal);
        return ResponseEntity.ok().build();
    }

    // ========== Statistiques ==========

    @GetMapping("/user/{userId}/statistics")
    @Operation(summary = "Statistiques des appareils", description = "Retourne les statistiques complètes des appareils pour un utilisateur")
    public ResponseEntity<DeviceService.DeviceStatistics> getDeviceStatistics(@PathVariable String userId) {
        DeviceService.DeviceStatistics statistics = deviceService.getDeviceStatistics(userId);
        return ResponseEntity.ok(statistics);
    }

    @GetMapping("/user/{userId}/online/count")
    @Operation(summary = "Compter les appareils en ligne", description = "Retourne le nombre d'appareils en ligne pour un utilisateur")
    public ResponseEntity<Long> countOnlineDevicesByUserId(@PathVariable String userId) {
        long count = deviceService.countOnlineDevicesByUserId(userId);
        return ResponseEntity.ok(count);
    }

    @GetMapping("/user/{userId}/offline/count")
    @Operation(summary = "Compter les appareils hors ligne", description = "Retourne le nombre d'appareils hors ligne pour un utilisateur")
    public ResponseEntity<Long> countOfflineDevicesByUserId(@PathVariable String userId) {
        long count = deviceService.countOfflineDevicesByUserId(userId);
        return ResponseEntity.ok(count);
    }

    // ========== Requêtes complexes ==========

    @GetMapping("/user/{userId}/with-locations")
    @Operation(summary = "Appareils avec dernières positions", description = "Retourne tous les appareils d'un utilisateur avec leurs dernières positions")
    public ResponseEntity<List<Device>> getDevicesWithLatestLocations(@PathVariable String userId) {
        List<Device> devices = deviceService.getDevicesWithLatestLocations(userId);
        return ResponseEntity.ok(devices);
    }

    @DeleteMapping("/cleanup/orphan")
    @Operation(summary = "Nettoyer les appareils orphelins", description = "Supprime les appareils associés à des utilisateurs invalides")
    public ResponseEntity<Void> cleanupOrphanDevices(@RequestBody List<String> validUserIds) {
        deviceService.cleanupOrphanDevices(validUserIds);
        return ResponseEntity.ok().build();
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