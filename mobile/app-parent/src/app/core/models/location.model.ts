import { GeofenceZone } from './zone.model';

export interface Location {
  id: string;
  latitude: number;
  longitude: number;
  timestamp: string;
  deviceId: string;
  geofenceZoneId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ZoneTransition {
  type: 'ENTRY' | 'EXIT';
  zone: GeofenceZone;
  timestamp: string;
  location: Location;
}

export interface LocationFilter {
  startDate?: string;
  endDate?: string;
  deviceId?: string;
  geofenceZoneId?: string;
}
