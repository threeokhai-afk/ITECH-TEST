import { Coordinates, CalculationMethod, PrayerTimes, Madhab } from 'adhan';

export interface PrayerStatus {
  currentPrayer: string;
  nextPrayer: string;
  nextPrayerTime: Date | null;
  prayers: Record<string, Date>;
}

export function getCalculationMethod(methodName: string) {
  switch (methodName) {
    case 'Karachi': return CalculationMethod.Karachi();
    case 'UmmAlQura': return CalculationMethod.UmmAlQura();
    case 'Dubai': return CalculationMethod.Dubai();
    case 'MoonsightingCommittee': return CalculationMethod.MoonsightingCommittee();
    case 'NorthAmerica': return CalculationMethod.NorthAmerica();
    case 'Kuwait': return CalculationMethod.Kuwait();
    case 'Qatar': return CalculationMethod.Qatar();
    case 'Singapore': return CalculationMethod.Singapore();
    case 'Egypt': return CalculationMethod.Egyptian();
    case 'MuslimWorldLeague':
    default:
      return CalculationMethod.MuslimWorldLeague();
  }
}

export function calculatePrayerTimes(
  lat: number,
  lon: number,
  date: Date,
  methodStr: string = 'MuslimWorldLeague',
  madhabStr: string = 'Shafi'
) {
  const coordinates = new Coordinates(lat, lon);
  const params = getCalculationMethod(methodStr);

  if (madhabStr === 'Hanafi') {
    params.madhab = Madhab.Hanafi;
  } else {
    params.madhab = Madhab.Shafi;
  }

  // Calculate prayer times
  const prayerTimes = new PrayerTimes(coordinates, date, params);

  return prayerTimes;
}

export function getLocalPrayerTimes(
  lat: number,
  lon: number,
  date: Date,
  methodStr: string = 'MuslimWorldLeague',
  madhabStr: string = 'Shafi'
) {
  const prayerTimes = calculatePrayerTimes(lat, lon, date, methodStr, madhabStr);

  return {
    fajr: prayerTimes.fajr,
    dhuhr: prayerTimes.dhuhr,
    asr: prayerTimes.asr,
    maghrib: prayerTimes.maghrib,
    isha: prayerTimes.isha
  };
}
