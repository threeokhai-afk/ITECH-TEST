
import { Card, CardContent } from '@/components/ui/card';

export function PrayerLegend() {
  const prayers = [
    { name: 'Fajr', desc: 'Dawn', color: 'bg-cyan-500' },
    { name: 'Dhuhr', desc: 'Noon', color: 'bg-yellow-500' },
    { name: 'Asr', desc: 'Afternoon', color: 'bg-green-500' },
    { name: 'Maghrib', desc: 'Sunset', color: 'bg-orange-500' },
    { name: 'Isha', desc: 'Night', color: 'bg-purple-500' },
  ];

  return (
    <Card className="w-full bg-black/40 border-white/5 backdrop-blur-md">
      <CardContent className="p-4 space-y-3">
        <h4 className="text-sm font-semibold mb-2">Wave Legend</h4>
        <div className="space-y-2">
          {prayers.map(p => (
            <div key={p.name} className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${p.color} shadow-[0_0_8px_currentColor]`} />
              <div>
                <div className="text-sm font-medium">{p.name}</div>
                <div className="text-xs text-muted-foreground">{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
