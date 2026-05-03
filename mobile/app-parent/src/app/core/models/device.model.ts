export interface Device {
  id: string;
  name: string;
  phoneReference: string;
  userId: string;
  online: boolean;
  batteryLevel: number;
  gpsSignal: 'STRONG' | 'GOOD' | 'WEAK' | 'NONE';
  lastConnection: string;
  deviceModel?: string;
  osVersion?: string;
  appVersion?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DeviceStatistics {
  totalDevices: number;
  onlineDevices: number;
  offlineDevices: number;
  lowBatteryDevices: number;
  onlinePercentage: number;
}

export interface DeviceRequest {
  name: string;
  phoneReference: string;
  userId: string;
  deviceModel?: string;
  osVersion?: string;
  appVersion?: string;
}

export interface DeviceFilter {
  search?: string;
  online?: boolean;
  lowBattery?: boolean;
  weakGps?: boolean;
  userId?: string;
}
