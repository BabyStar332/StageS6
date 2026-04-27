package com.familytracker.entity;

import com.familytracker.enums.NotificationType;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "notifications")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
@ToString(exclude = {"devices"})
@EqualsAndHashCode(callSuper = true, exclude = {"devices"})
public class Notification extends BaseEntity {
    
    private String message;
    
    @Enumerated(EnumType.STRING)
    private NotificationType type;
    
    @Column(name = "is_read")
    @Builder.Default
    private Boolean read = false;
    
    @JsonIgnore
    @ManyToMany
    @JoinTable(
        name = "notification_triggers",
        joinColumns = @JoinColumn(name = "notification_id"),
        inverseJoinColumns = @JoinColumn(name = "device_id")
    )
    @Builder.Default
    private List<Device> devices = new ArrayList<>();
    
    public Notification(String message, NotificationType type) {
        this.message = message;
        this.type = type;
    }
    
    public void markAsRead() {
        this.read = true;
    }
}