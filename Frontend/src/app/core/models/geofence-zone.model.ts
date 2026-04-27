export interface GeofenceZone {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  radiusMeters: number;
  userId: string;
  parentId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ZoneWithDistance {
  zone: GeofenceZone;
  distanceMeters: number;
}

export interface ZoneWithLocationCount {
  zone: GeofenceZone;
  locationCount: number;
}

export interface ZoneNameId {
  id: string;
  name: string;
}

export interface ZoneStatistics {
  totalZones: number;
  rootZones: number;
  childZones: number;
  zonesWithoutLocations: number;
  averageRadiusMeters: number;
  averageRadiusKm: number;
}

export interface GeofenceZoneRequest {
  name: string;
  latitude: number;
  longitude: number;
  radiusMeters: number;
  userId: string;
  parentId?: string;
}