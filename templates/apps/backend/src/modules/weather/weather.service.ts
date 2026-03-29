import { weatherRepository } from "@backend/modules/weather/weather.repository";
import { weatherErrors } from "@backend/modules/weather/weather.constants";
import type { WeatherDocument } from "@backend/modules/weather/weather.model";
import type { CreateWeather } from "@backend/modules/weather/weather.schema";

const weatherService = {
  getAll: async (): Promise<WeatherDocument[]> => {
    return weatherRepository.findAll();
  },

  getByCity: async (city: string): Promise<WeatherDocument> => {
    const data = await weatherRepository.findByCity(city);
    if (!data) throw weatherErrors.notFound(city);
    return data;
  },

  create: async (input: CreateWeather): Promise<WeatherDocument> => {
    const existing = await weatherRepository.findByCity(input.city);
    if (existing) throw weatherErrors.alreadyExists(input.city);
    return weatherRepository.create(input);
  },
};

export { weatherService };
