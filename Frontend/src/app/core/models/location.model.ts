import { GeofenceZone } from './geofence-zone.model';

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

export interface LocationWithDistance {
  location: Location;
  distanceMeters: number;
}

export interface SpeedSegment {
  fromLocation: Location;
  toLocation: Location;
  speedMps: number;
  speedKmh: number;
}

export interface HourlyStats {
  hour: string;
  pointCount: number;
  firstPoint: string;
  lastPoint: string;
}

export interface ZoneTimeSpent {
  geofenceZone: GeofenceZone;
  entryTime: string;
  exitTime: string;
  durationSeconds: number;
  durationFormatted: string;
}

export interface ZoneTransition {
  type: 'ENTRY' | 'EXIT';
  zone: GeofenceZone;
  timestamp: string;
  location: Location;
}

export interface LocationRequest {
  latitude: number;
  longitude: number;
  deviceId: string;
  timestamp?: string;
}

export interface LocationFilter {
  startDate?: string;
  endDate?: string;
  deviceId?: string;
  geofenceZoneId?: string;
  minLat?: number;
  maxLat?: number;
  minLon?: number;
  maxLon?: number;
}