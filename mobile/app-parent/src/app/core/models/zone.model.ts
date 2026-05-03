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
