import { useQuery } from '@tanstack/react-query';
import { useWeatherStore } from '@/store/useWeatherStore';

export function useWeather() {
  const { location, unit } = useWeatherStore();

  return useQuery({
    queryKey: ['weather', location?.latitude, location?.longitude, unit],
    queryFn: async () => {
      if (!location) throw new Error("No location set");
      
      const queryParams = new URLSearchParams({
        latitude: location.latitude.toString(),
        longitude: location.longitude.toString(),
        current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,uv_index,visibility',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,uv_index_max',
        hourly: 'temperature_2m,weather_code',
        timezone: 'auto',
        forecast_days: '7'
      });

      if (unit === 'fahrenheit') {
        queryParams.set('temperature_unit', 'fahrenheit');
      }

      const res = await fetch(`https://api.open-meteo.com/v1/forecast?${queryParams.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch weather data");
      return res.json();
    },
    enabled: !!location,
    staleTime: 5 * 60 * 1000, // cache for 5 minutes
  });
}
