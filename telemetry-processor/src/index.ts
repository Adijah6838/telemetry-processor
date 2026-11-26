import * as fs from 'fs';
import * as path from 'path';
import { calculateMovingAverage } from './core/calculator';
import { checkThresholds } from './core/alerting';
import type { SensorReading, AlertConfig } from './types';

const CONFIG: AlertConfig = { maxTemperature: 30 };
const WINDOW_SIZE = 3;

function runTelemetryProcessor() {
  console.log(`\n========================================`);
  console.log(`📊 TELEMETRY PROCESSOR STARTING`);
  console.log(`========================================\n`);

  const dataPath = path.join(__dirname, '../data/telemetry.json');

  try {
    // PRODUCTION SAFEGUARD: Strip BOM if it exists
    const rawData = fs.readFileSync(dataPath, 'utf-8').replace(/^\uFEFF/, '');
    const readings: SensorReading[] = JSON.parse(rawData);
    console.log(`✅ Successfully loaded ${readings.length} sensor readings.`);

    const temperatures = readings.map(r => r.temperature);
    const movingAverages = calculateMovingAverage(temperatures, WINDOW_SIZE);
    
    console.log(`\n📈 Moving Average (Window Size: ${WINDOW_SIZE}):`);
    movingAverages.forEach((avg, index) => {
      console.log(`   Step ${index + 1}: ${avg.toFixed(2)}°C`);
    });

    const alerts = checkThresholds(readings, CONFIG);
    console.log(`\n🚨 Threshold Alerts (Max: ${CONFIG.maxTemperature}°C):`);
    
    if (alerts.length === 0) {
      console.log(`   ✅ No alerts. All temperatures are within safe limits.`);
    } else {
      alerts.forEach(alert => {
        console.log(`   [${alert.timestamp}] ${alert.message}`);
      });
    }

    console.log(`\n========================================`);
    console.log(`🏁 PROCESS COMPLETE`);
    console.log(`========================================\n`);

  } catch (error) {
    console.error(`❌ FATAL ERROR: Could not process telemetry data.`);
    console.error(error);
    process.exit(1);
  }
}

runTelemetryProcessor();
