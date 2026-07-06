import { Coordinates, PrayerTimes } from 'adhan';
import { getCalculationMethod } from './prayer';
import { majorCities } from '@/data/cities';

export type WavefrontPoint = { lat: number; lng: number };
export type PrayerWavefronts = Record<string, WavefrontPoint[]>;

// A cache to avoid recomputing the entire grid if the time hasn't changed much
let cachedWavefronts: PrayerWavefronts | null = null;
let lastSimulatedTime: number = 0;

export function generateWavefronts(simulatedTimeMs: number): PrayerWavefronts {
  // Update only every 1 minute of simulated time to save computation
  if (cachedWavefronts && Math.abs(simulatedTimeMs - lastSimulatedTime) < 60000) {
    return cachedWavefronts;
  }

  const simulatedDate = new Date(simulatedTimeMs);
  const lats = [];
  // Grid step can be tuned for performance (2 to 5 degrees)
  const latStep = 5;
  const lonStep = 2;

  // We scan latitudes from -60 to 70 (excluding extreme poles where prayer times are edge cases)
  for (let lat = -60; lat <= 70; lat += latStep) {
    lats.push(lat);
  }

  const prayers = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const fronts: PrayerWavefronts = {
    fajr: [],
    dhuhr: [],
    asr: [],
    maghrib: [],
    isha: []
  };

  const params = getCalculationMethod('MuslimWorldLeague');

  for (const lat of lats) {
    let closestForLat: Record<string, { diff: number; lon: number }> = {
      fajr: { diff: Infinity, lon: 0 },
      dhuhr: { diff: Infinity, lon: 0 },
      asr: { diff: Infinity, lon: 0 },
      maghrib: { diff: Infinity, lon: 0 },
      isha: { diff: Infinity, lon: 0 }
    };

    // Scan longitudes to find where the prayer time is closest to the simulated time
    for (let lon = -180; lon <= 180; lon += lonStep) {
      const coords = new Coordinates(lat, lon);

      // Compute times for the simulated date
      let pt = new PrayerTimes(coords, simulatedDate, params);

      prayers.forEach((prayer) => {
        // @ts-ignore
        const time: Date = pt[prayer];
        if (time && !isNaN(time.getTime())) {
          const diffMin = Math.abs(time.getTime() - simulatedTimeMs) / 60000;

          if (diffMin < closestForLat[prayer].diff) {
            closestForLat[prayer] = { diff: diffMin, lon };
          }
        }
      });
    }

    // Threshold: if the closest difference is within an acceptable active window (e.g., +/- 15 mins)
    // For visual wavefronts, we want the continuous line, so we keep it even if diff is larger,
    // but we can filter if the diff is too huge (e.g. crossing day boundaries abruptly).
    prayers.forEach((prayer) => {
      if (closestForLat[prayer].diff < 60) {
        fronts[prayer].push({ lat, lng: closestForLat[prayer].lon });
      }
    });
  }

  // Smooth lines could be applied here if needed, but react-globe.gl Paths can handle raw points

  cachedWavefronts = fronts;
  lastSimulatedTime = simulatedTimeMs;
  return fronts;
}

export function getActiveCitiesNearWavefront(simulatedTimeMs: number) {
  const simulatedDate = new Date(simulatedTimeMs);
  const params = getCalculationMethod('MuslimWorldLeague');

  const active: { city: string; prayer: string; diffMin: number }[] = [];

  for (const city of majorCities) {
    const coords = new Coordinates(city.lat, city.lon);
    const pt = new PrayerTimes(coords, simulatedDate, params);

    const prayers = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
    for (const p of prayers) {
      // @ts-ignore
      const time: Date = pt[p];
      if (time && !isNaN(time.getTime())) {
        const diffMin = (time.getTime() - simulatedTimeMs) / 60000;

        // Active window: upcoming in 15 mins, or passed within 5 mins
        if (diffMin > -5 && diffMin < 15) {
          active.push({
            city: city.name,
            prayer: p,
            diffMin
          });
        }
      }
    }
  }

  // Sort by closest diff
  return active.sort((a, b) => Math.abs(a.diffMin) - Math.abs(b.diffMin)).slice(0, 5);
}
