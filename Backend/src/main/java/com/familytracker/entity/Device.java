package com.familytracker.entity;

import com.familytracker.enums.GPSSignal;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "devices", uniqueConstraints = { @UniqueConstraint(columnNames = "phone_reference")})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
@ToString(exclude = {"locations", "notifications"})
@EqualsAndHashCode(callSuper = true, exclude = {"locations", "notifications"})
public class Device extends BaseEntity {

    @Column(name = "phone_reference", nullable = false, unique = true, length = 100)
    private String phoneReference;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(name = "user_id", nullable = false)
    private String userId;

    private Boolean online;

    @Column(name = "battery_level")
    private Integer batteryLevel;

    @Enumerated(EnumType.STRING)
    @Column(name = "gps_signal")
    private GPSSignal gpsSignal;

    @Column(name = "last_connection")
    private LocalDateTime lastConnection;

    @JsonIgnore
    @OneToMany(mappedBy = "device", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @Builder.Default
    private List<Location> locations = new ArrayList<>();

    @JsonIgnore
    @ManyToMany(mappedBy = "devices", fetch = FetchType.LAZY)
    @Builder.Default
    private List<Notification> notifications = new ArrayList<>();

    public Device(String phoneReference, String name, String userId) {
        this.phoneReference = phoneReference;
        this.name = name;
        this.userId = userId;
        this.online = true;
        this.batteryLevel = 100;
        this.gpsSignal = GPSSignal.GOOD;
        this.lastConnection = LocalDateTime.now();
    }

    public void updateConnection() {
        this.lastConnection = LocalDateTime.now();
        this.online = true;
    }

    public void updateBattery(int level) {
        this.batteryLevel = level;
        if (level < 15) {
            this.online = false;
        }
    }

    public void updateGpsSignal(GPSSignal signal) {
        this.gpsSignal = signal;
    }
}