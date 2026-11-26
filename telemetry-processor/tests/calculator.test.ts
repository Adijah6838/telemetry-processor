import { calculateMovingAverage } from '../src/core/calculator';

describe('calculateMovingAverage', () => {
  it('should calculate the moving average for a standard array', () => {
    const data = [10, 20, 30, 40, 50];
    const windowSize = 2;
    const result = calculateMovingAverage(data, windowSize);
    
    // (10+20)/2 = 15, (20+30)/2 = 25, (30+40)/2 = 35, (40+50)/2 = 45
    expect(result).toEqual([15, 25, 35, 45]);
  });

  it('should throw an error if window size is less than 1', () => {
    expect(() => calculateMovingAverage([10, 20], 0)).toThrow("Window size must be greater than 0");
  });
});