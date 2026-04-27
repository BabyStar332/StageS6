-- V2: Création de la table d'archive pour les notifications
CREATE TABLE IF NOT EXISTS notifications_archive (
    id UUID PRIMARY KEY,
    message TEXT NOT NULL,
    type VARCHAR(20) NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE,
    updated_at TIMESTAMP WITH TIME ZONE
);

-- Index pour la table d'archive
CREATE INDEX idx_notifications_archive_type ON notifications_archive(type);
CREATE INDEX idx_notifications_archive_created_at ON notifications_archive(created_at);

COMMENT ON TABLE notifications_archive IS 'Table d''archivage des anciennes notifications';
