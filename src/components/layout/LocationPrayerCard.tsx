import { useEffect, useState } from 'react';
import { useAzanStore } from '@/store/useAzanStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getLocalPrayerTimes } from '@/lib/prayer';
import { getTimezoneFromCoords } from '@/lib/timezone';
import { formatInTimeZone } from 'date-fns-tz';

export function LocationPrayerCard() {
  const { selectedLocation, calculationMethod, madhab, simulatedTime } = useAzanStore();
  const [times, setTimes] = useState<any>(null);
  const [tz, setTz] = useState('UTC');

  useEffect(() => {
    if (selectedLocation) {
      const timezone = getTimezoneFromCoords(selectedLocation.lat, selectedLocation.lon);
      setTz(timezone);
      const today = new Date(simulatedTime);
      const localTimes = getLocalPrayerTimes(
        selectedLocation.lat,
        selectedLocation.lon,
        today,
        calculationMethod,
        madhab
      );
      setTimes(localTimes);
    }
  }, [selectedLocation, calculationMethod, madhab, simulatedTime]);

  if (!selectedLocation) return null;

  return (
    <Card className="w-full mt-4 bg-black/40 border-white/5">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg text-primary">{selectedLocation.name}</CardTitle>
        <div className="text-xs text-muted-foreground">
          Local time: {formatInTimeZone(new Date(simulatedTime), tz, 'hh:mm:ss a')}
        </div>
      </CardHeader>
      <CardContent>
        {times && (
          <div className="space-y-2 mt-2">
            {['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].map(p => {
              const pTime = times[p];
              return (
                <div key={p} className="flex justify-between items-center text-sm border-b border-white/10 pb-1 last:border-0">
                  <span className="capitalize">{p}</span>
                  <span className="font-mono">
                    {pTime && !isNaN(pTime.getTime())
                      ? formatInTimeZone(pTime, tz, 'hh:mm a')
                      : '--:--'}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
