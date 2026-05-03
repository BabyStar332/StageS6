export interface Device {
  id?: string;
  deviceId: string;          
  name: string;               
  phoneReference: string;     
  userId?: string;          
  online: boolean;
  batteryLevel: number;
  gpsSignal: 'STRONG' | 'GOOD' | 'WEAK' | 'NONE';
  deviceModel: string;
  osVersion?: string;
  appVersion?: string;
  lastConnection: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DeviceRegistrationRequest {
  deviceId: string;
  name: string;
  phoneReference: string;
  deviceModel: string;
  osVersion: string;
  appVersion: string;
  batteryLevel: number;
  online: boolean;
  latitude: number;
  longitude: number;
  lastConnection: string;
}

export interface DeviceUpdateRequest {
  deviceId: string;
  latitude: number;
  longitude: number;
  batteryLevel: number;
  online: boolean;
  lastConnection: string;
}