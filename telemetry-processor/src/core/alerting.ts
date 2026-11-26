import { SensorReading, AlertConfig, Alert } from '../types';

export function checkThresholds(data: SensorReading[], config: AlertConfig): Alert[] {
  const alerts: Alert[] = [];

  for (const reading of data) {
    // FIXED: Now using strict inequality (>)
    if (reading.temperature > config.maxTemperature) {
      alerts.push({
        timestamp: reading.timestamp,
        message: `CRITICAL: Temperature ${reading.temperature}°C exceeds max ${config.maxTemperature}°C`
      });
    }
  }

  return alerts;
}
