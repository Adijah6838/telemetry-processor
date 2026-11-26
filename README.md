# Telemetry Processor CLI

A professional Node.js/TypeScript CLI tool designed for scientific workflows. It ingests raw JSON sensor data, calculates a moving average to smooth out noise, and triggers threshold alerts for critical temperatures.

## 🏗️ Architecture
- **`src/core/calculator.ts`**: Pure mathematical logic for the sliding-window moving average.
- **`src/core/alerting.ts`**: Logic for strict threshold checking.
- **`src/index.ts`**: CLI Entry point handling file I/O.
- **`tests/`**: Comprehensive Jest test suite (100% TDD).

## 🚀 Getting Started

1. Install dependencies:
   ```bash
   npm install