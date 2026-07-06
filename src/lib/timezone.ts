import tzlookup from 'tz-lookup';

export function getTimezoneFromCoords(lat: number, lon: number): string {
  try {
    return tzlookup(lat, lon);
  } catch (error) {
    console.error('Error looking up timezone for', lat, lon, error);
    return 'UTC';
  }
}
