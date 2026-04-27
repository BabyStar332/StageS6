package com.familytracker.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "geofence_zones")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
@ToString(exclude = {"parent", "locations"})
@EqualsAndHashCode(callSuper = true, exclude = {"parent", "locations"})
public class GeofenceZone extends BaseEntity {
    
    private String name;
    private BigDecimal latitude;
    private BigDecimal longitude;
    
    @Builder.Default
    private Integer radiusMeters = 100;
    
    @Column(name = "user_id", nullable = false)
    private String userId;
    
    @ManyToOne
    @JoinColumn(name = "parent_id")
    @JsonIgnore
    private GeofenceZone parent;
    
    @JsonIgnore
    @OneToMany(mappedBy = "geofenceZone", cascade = CascadeType.ALL)
    @Builder.Default
    private List<Location> locations = new ArrayList<>();
    
    public GeofenceZone(String name, BigDecimal latitude, BigDecimal longitude, String userId) {
        this.name = name;
        this.latitude = latitude;
        this.longitude = longitude;
        this.userId = userId;
    }
}