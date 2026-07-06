import { useEffect } from 'react';
import { useAzanStore } from '@/store/useAzanStore';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { format } from 'date-fns';

export function TimelineControls() {
  const {
    simulatedTime, setSimulatedTime,
    isLiveMode, setIsLiveMode,
    simulationSpeed, setSimulationSpeed
  } = useAzanStore();

  useEffect(() => {
    let interval: number;
    if (isLiveMode) {
      interval = window.setInterval(() => {
        setSimulatedTime(Date.now());
      }, 1000);
    } else {
      interval = window.setInterval(() => {
        setSimulatedTime(useAzanStore.getState().simulatedTime + 1000 * simulationSpeed);
      }, 1000); // 1 real sec = simulationSpeed simulated secs
    }
    return () => clearInterval(interval);
  }, [isLiveMode, simulationSpeed, setSimulatedTime]);

  const handleReset = () => {
    setIsLiveMode(true);
    setSimulationSpeed(1);
    setSimulatedTime(Date.now());
  };

  const speedOptions = [1, 2, 4, 8, 60]; // 60 for fast demo

  return (
    <div className="glass-panel p-4 flex flex-col md:flex-row items-center justify-between gap-4 pointer-events-auto">
      <div className="flex items-center space-x-4">
        <Button
          variant={isLiveMode ? "default" : "outline"}
          size="sm"
          onClick={handleReset}
          className="w-24"
        >
          <RotateCcw size={14} className="mr-2" />
          Live
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsLiveMode(!isLiveMode)}
        >
          {isLiveMode ? <Pause size={16} /> : <Play size={16} />}
        </Button>
      </div>

      <div className="flex-1 w-full max-w-xl flex flex-col space-y-2">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{format(new Date(simulatedTime), 'HH:mm:ss')} (UTC)</span>
        </div>
        {/* Simple mock slider for aesthetic, changing it jumps time */}
        <Slider
          value={[(simulatedTime % (24 * 60 * 60 * 1000)) / (24 * 60 * 60 * 1000) * 100]}
          onValueChange={(val) => {
            setIsLiveMode(false);
            const startOfDay = new Date(simulatedTime).setUTCHours(0,0,0,0);
            setSimulatedTime(startOfDay + (val[0] / 100) * 24 * 60 * 60 * 1000);
          }}
        />
      </div>

      <div className="flex items-center space-x-2 bg-black/20 p-1 rounded-lg">
        {speedOptions.map(speed => (
          <Button
            key={speed}
            variant={simulationSpeed === speed && !isLiveMode ? "secondary" : "ghost"}
            size="sm"
            className="h-7 px-2 text-xs"
            onClick={() => {
              setIsLiveMode(false);
              setSimulationSpeed(speed);
            }}
          >
            {speed}x
          </Button>
        ))}
      </div>
    </div>
  );
}
