-- Création de l'extension UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ========== TABLE DEVICES ==========
CREATE TABLE devices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    phone_reference VARCHAR(100) UNIQUE NOT NULL,  
    user_id VARCHAR(255) NOT NULL,
    online BOOLEAN DEFAULT TRUE,                       
    battery_level INTEGER DEFAULT 100,                 
    gps_signal VARCHAR(20) DEFAULT 'GOOD',            
    last_connection TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ========== TABLE GEOFENCE_ZONES ==========
CREATE TABLE geofence_zones (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    parent_id UUID,
    latitude DECIMAL(10,8) NOT NULL,
    longitude DECIMAL(11,8) NOT NULL,
    user_id VARCHAR(255) NOT NULL,
    radius_meters INTEGER NOT NULL DEFAULT 100,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Contrainte de clé étrangère pour parent_id
    CONSTRAINT fk_geofence_zone_parent FOREIGN KEY (parent_id) REFERENCES geofence_zones(id) ON DELETE SET NULL
);

-- ========== TABLE LOCATIONS ==========
CREATE TABLE locations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    device_id UUID NOT NULL,
    geofence_zone_id UUID,
    latitude DECIMAL(10,8) NOT NULL,
    longitude DECIMAL(11,8) NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Contraintes de clés étrangères
    CONSTRAINT fk_location_device FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE CASCADE,
    CONSTRAINT fk_location_geofence_zone FOREIGN KEY (geofence_zone_id) REFERENCES geofence_zones(id) ON DELETE SET NULL
);

-- ========== TABLE NOTIFICATIONS ==========
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    message TEXT NOT NULL,
    type VARCHAR(20) NOT NULL,                         -- Enum NotificationType: OUT_OF_CIRCLE, LOW_BATTERY, PHONE_OFF
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ========== TABLE NOTIFICATION_TRIGGERS (Table de liaison N-N) ==========
CREATE TABLE notification_triggers (
    notification_id UUID NOT NULL,
    device_id UUID NOT NULL,
    PRIMARY KEY (notification_id, device_id),
    
    CONSTRAINT fk_nt_notification FOREIGN KEY (notification_id) REFERENCES notifications(id) ON DELETE CASCADE,
    CONSTRAINT fk_nt_device FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE CASCADE
);

-- ========== INDEX ==========
-- Index pour locations
CREATE INDEX idx_locations_device_id ON locations(device_id);
CREATE INDEX idx_locations_timestamp ON locations(timestamp);
CREATE INDEX idx_locations_geofence_zone_id ON locations(geofence_zone_id);

-- Index pour devices
CREATE INDEX idx_devices_user_id ON devices(user_id);
CREATE INDEX idx_devices_online ON devices(online);
CREATE INDEX idx_devices_phone_reference ON devices(phone_reference);
CREATE INDEX idx_devices_battery_level ON devices(battery_level);
CREATE INDEX idx_devices_gps_signal ON devices(gps_signal);

-- Index pour geofence_zones
CREATE INDEX idx_geofence_zones_user_id ON geofence_zones(user_id);
CREATE INDEX idx_geofence_zones_parent_id ON geofence_zones(parent_id);

-- Index pour notifications
CREATE INDEX idx_notifications_type ON notifications(type);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at);

-- Index composites
CREATE INDEX idx_locations_device_timestamp ON locations(device_id, timestamp);

-- ========== COMMENTAIRES ==========
COMMENT ON COLUMN devices.phone_reference IS 'Référence téléphone unique pour l''appareil';
COMMENT ON COLUMN devices.user_id IS 'ID Keycloak de l''utilisateur';
COMMENT ON COLUMN devices.online IS 'Statut en ligne de l''appareil';
COMMENT ON COLUMN devices.battery_level IS 'Niveau de batterie (0-100%)';
COMMENT ON COLUMN devices.gps_signal IS 'Qualité du signal GPS (GOOD, WEAK, NONE)';
COMMENT ON TABLE geofence_zones IS 'Zones géographiques pour le géofencing';
COMMENT ON COLUMN geofence_zones.radius_meters IS 'Rayon de la zone géographique en mètres';
COMMENT ON COLUMN notifications.type IS 'Type de notification: OUT_OF_CIRCLE, LOW_BATTERY, PHONE_OFF';
COMMENT ON TABLE notification_triggers IS 'Table de liaison entre notifications et appareils';