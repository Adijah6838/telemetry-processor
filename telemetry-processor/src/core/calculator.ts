export function calculateMovingAverage(data: number[], windowSize: number): number[] {
  if (windowSize < 1) {
    throw new Error("Window size must be greater than 0");
  }
  
  if (windowSize > data.length) {
    return [];
  }

  const result: number[] = [];
  
  // Slide the window across the data array
  for (let i = 0; i <= data.length - windowSize; i++) {
    let sum = 0;
    // Calculate the sum of the current window
    for (let j = 0; j < windowSize; j++) {
      sum += data[i + j];
    }
    result.push(sum / windowSize);
  }
  
  return result;
}