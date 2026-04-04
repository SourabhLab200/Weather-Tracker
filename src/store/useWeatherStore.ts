import { create } from 'zustand';

export interface LocationData {
  name: string;
  latitude: number;
  longitude: number;
}

interface WeatherState {
  location: LocationData | null;
  setLocation: (loc: LocationData) => void;
  unit: 'celsius' | 'fahrenheit';
  setUnit: (unit: 'celsius' | 'fahrenheit') => void;
}

export const useWeatherStore = create<WeatherState>((set) => ({
  location: null,
  setLocation: (loc) => set({ location: loc }),
  unit: 'celsius',
  setUnit: (unit) => set({ unit }),
}));
