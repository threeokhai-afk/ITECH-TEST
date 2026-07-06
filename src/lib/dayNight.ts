

export function getSunPosition(simulatedTimeMs: number) {
  // const date = new Date(simulatedTimeMs);

  // Get sun position for the center of the earth (lat: 0, lon: 0) to find the subsolar point
  // However, SunCalc calculates from a specific viewpoint.
  // To find the subsolar point (where sun is directly overhead):

  const now = new Date(simulatedTimeMs);
  // Calculate subsolar point using basic astronomical formulas
  // Simplified for UI purposes

  // Day of year
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);

  // Declination (Latitude of subsolar point)
  const declination = -23.44 * Math.cos((360 / 365) * (dayOfYear + 10) * (Math.PI / 180));

  // Hour angle (Longitude of subsolar point)
  // 15 degrees per hour from solar noon at UTC
  const utcHours = now.getUTCHours() + now.getUTCMinutes() / 60 + now.getUTCSeconds() / 3600;
  let longitude = (12 - utcHours) * 15;
  if (longitude < -180) longitude += 360;
  if (longitude > 180) longitude -= 360;

  return { lat: declination, lng: longitude };
}
