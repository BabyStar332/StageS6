export interface Location {
  id?: string;
  deviceId: string;
  latitude: number;
  longitude: number;
  accuracy: number;
  speed: number | null;
  altitude: number | null;
  timestamp: string;
  batteryLevel: number;
  isMoving: boolean;
}

export interface LocationBatch {
  deviceId: string;
  locations: Location[];
}