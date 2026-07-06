
import { useAzanStore } from '@/store/useAzanStore';
import { Switch } from '@/components/ui/switch';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export function PrayerLayerPanel() {
  const { prayerLayers, togglePrayerLayer, setAllPrayerLayers } = useAzanStore();

  const prayers = [
    { id: 'fajr', label: 'Fajr', color: 'bg-cyan-500' },
    { id: 'dhuhr', label: 'Dhuhr', color: 'bg-yellow-500' },
    { id: 'asr', label: 'Asr', color: 'bg-green-500' },
    { id: 'maghrib', label: 'Maghrib', color: 'bg-orange-500' },
    { id: 'isha', label: 'Isha', color: 'bg-purple-500' },
  ] as const;

  const allEnabled = Object.values(prayerLayers).every(Boolean);

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm">Prayer Layers</CardTitle>
          <button
            className="text-xs text-muted-foreground hover:text-foreground underline"
            onClick={() => setAllPrayerLayers(!allEnabled)}
          >
            {allEnabled ? 'Hide All' : 'Show All'}
          </button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {prayers.map((prayer) => (
          <div key={prayer.id} className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${prayer.color}`} />
              <span className="text-sm">{prayer.label}</span>
            </div>
            <Switch
              checked={prayerLayers[prayer.id]}
              onCheckedChange={() => togglePrayerLayer(prayer.id)}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
