export function generateLiveData() {
  const power = +(3 + Math.random() * 3).toFixed(2);   // 3 to 6 kW
  const voltage = +(210 + Math.random() * 20).toFixed(2);
  const current = +(power * 1000 / voltage).toFixed(2);
  const energyToday = +(Math.random() * 40).toFixed(2);

  return {
    power,
    voltage,
    current,
    energyToday,
    timestamp: new Date().toISOString()
  };
}
