function normalize(value, min = 0, max = 1) {
  return (value - min) / (max - min);
}

export function calculateRisk(edge, currentHour) {
  let crime = normalize(edge.crime);
  let lighting = normalize(1 - edge.lighting); // low lighting = high risk
  let crowd = normalize(1 - edge.crowd);
  let cctv = normalize(edge.cctv);

  let nightFactor = currentHour >= 19 || currentHour <= 5 ? 1 : 0;

  // Dynamic scaling
  let lightingWeight = 0.25;
  let crowdWeight = 0.15;

  if (nightFactor === 1) {
    lightingWeight *= 1.5;
    crowdWeight *= 1.3;
  }

  let risk =
    0.35 * crime +
    lightingWeight * lighting +
    crowdWeight * crowd +
    0.15 * nightFactor -
    0.10 * cctv;

  return Math.max(0, Math.min(1, risk));
}