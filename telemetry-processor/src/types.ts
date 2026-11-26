export interface SensorReading {
  timestamp: string;
  temperature: number;
}

export interface AlertConfig {
  maxTemperature: number;
}

export interface Alert {
  timestamp: string;
  message: string;
}