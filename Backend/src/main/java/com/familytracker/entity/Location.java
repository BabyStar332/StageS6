package com.familytracker.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.UUID;

@Entity
@Table(name = "locations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
@ToString(exclude = {"device", "geofenceZone"})
@EqualsAndHashCode(callSuper = true, exclude = {"device", "geofenceZone"})
public class Location extends BaseEntity {
    
    @Column(nullable = false, precision = 10, scale = 8)
    private BigDecimal latitude;
    
    @Column(nullable = false, precision = 11, scale = 8)
    private BigDecimal longitude;
    
    @Column(nullable = false)
    @Builder.Default
    private OffsetDateTime timestamp = OffsetDateTime.now();
    
    @ManyToOne
    @JoinColumn(name = "device_id", nullable = false)
    @JsonIgnore
    private Device device;
    
    @ManyToOne
    @JoinColumn(name = "geofence_zone_id")
    @JsonIgnore
    private GeofenceZone geofenceZone;
    
    public Location(BigDecimal latitude, BigDecimal longitude) {
        this.latitude = latitude;
        this.longitude = longitude;
        this.timestamp = OffsetDateTime.now();
    }
    
    public Location(BigDecimal latitude, BigDecimal longitude, Device device) {
        this.latitude = latitude;
        this.longitude = longitude;
        this.device = device;
        this.timestamp = OffsetDateTime.now();
    }
    
    public boolean isInsideZone() {
        if (geofenceZone == null) return false;
        double lat1 = latitude.doubleValue();
        double lon1 = longitude.doubleValue();
        double lat2 = geofenceZone.getLatitude().doubleValue();
        double lon2 = geofenceZone.getLongitude().doubleValue();
        double distance = calculateDistance(lat1, lon1, lat2, lon2);
        return distance <= geofenceZone.getRadiusMeters();
    }
    
    private double calculateDistance(double lat1, double lon1, double lat2, double lon2) {
        double R = 6371000;
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                   Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2)) *
                   Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
}