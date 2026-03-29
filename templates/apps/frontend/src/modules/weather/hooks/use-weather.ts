import { useQuery } from "@tanstack/react-query";
import { getAllWeatherOptions } from "@frontend/generated";

const useWeather = () => {
  const query = useQuery({ ...getAllWeatherOptions() });
  return {
    weather: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    isEmpty: query.data?.length === 0,
  };
};

export { useWeather };
