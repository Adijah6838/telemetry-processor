import { checkThresholds } from '../src/core/alerting';
import { SensorReading, AlertConfig } from '../src/types';

describe('checkThresholds', () => {
  const config: AlertConfig = { maxTemperature: 30 };
  
  it('should return an empty array if all temperatures are safe', () => {
    const data: SensorReading[] = [
      { timestamp: "10:00", temperature: 20 },
      { timestamp: "10:01", temperature: 25 }
    ];
    const result = checkThresholds(data, config);
    expect(result).toEqual([]);
  });

  it('should return an alert if a temperature exceeds the max threshold', () => {
    const data: SensorReading[] = [
      { timestamp: "10:00", temperature: 20 },
      { timestamp: "10:01", temperature: 35 },
      { timestamp: "10:02", temperature: 28 }
    ];
    const result = checkThresholds(data, config);
    
    expect(result).toEqual([
      { timestamp: "10:01", message: "CRITICAL: Temperature 35°C exceeds max 30°C" }
    ]);
  });

  it('should NOT return an alert if the temperature is exactly at the threshold', () => {
    const data: SensorReading[] = [
      { timestamp: "10:00", temperature: 30 }
    ];
    const result = checkThresholds(data, config);
    expect(result).toEqual([]);
  });
});
