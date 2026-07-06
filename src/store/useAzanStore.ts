import { create } from 'zustand';

export interface Location {
  name: string;
  lat: number;
  lon: number;
  timezone?: string;
}

interface PrayerLayers {
  fajr: boolean;
  dhuhr: boolean;
  asr: boolean;
  maghrib: boolean;
  isha: boolean;
}

interface AzanState {
  selectedLocation: Location | null;
  setSelectedLocation: (location: Location) => void;

  prayerLayers: PrayerLayers;
  togglePrayerLayer: (prayer: keyof PrayerLayers) => void;
  setAllPrayerLayers: (enabled: boolean) => void;

  calculationMethod: string;
  setCalculationMethod: (method: string) => void;

  madhab: string;
  setMadhab: (madhab: string) => void;

  simulatedTime: number; // Unix timestamp in ms
  setSimulatedTime: (time: number) => void;

  isLiveMode: boolean;
  setIsLiveMode: (live: boolean) => void;

  simulationSpeed: number; // 1, 2, 4, 8
  setSimulationSpeed: (speed: number) => void;
}

export const useAzanStore = create<AzanState>((set) => ({
  selectedLocation: null,
  setSelectedLocation: (location) => set({ selectedLocation: location }),

  prayerLayers: {
    fajr: true,
    dhuhr: true,
    asr: true,
    maghrib: true,
    isha: true,
  },
  togglePrayerLayer: (prayer) =>
    set((state) => ({
      prayerLayers: {
        ...state.prayerLayers,
        [prayer]: !state.prayerLayers[prayer],
      },
    })),
  setAllPrayerLayers: (enabled) =>
    set({
      prayerLayers: {
        fajr: enabled,
        dhuhr: enabled,
        asr: enabled,
        maghrib: enabled,
        isha: enabled,
      },
    }),

  calculationMethod: 'MuslimWorldLeague',
  setCalculationMethod: (method) => set({ calculationMethod: method }),

  madhab: 'Shafi',
  setMadhab: (madhab) => set({ madhab: madhab }),

  simulatedTime: Date.now(),
  setSimulatedTime: (time) => set({ simulatedTime: time }),

  isLiveMode: true,
  setIsLiveMode: (live) => set({ isLiveMode: live }),

  simulationSpeed: 1,
  setSimulationSpeed: (speed) => set({ simulationSpeed: speed }),
}));
