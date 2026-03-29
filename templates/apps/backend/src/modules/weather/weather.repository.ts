import {
  WeatherModel,
  type WeatherDocument,
} from "@backend/modules/weather/weather.model";
import type { CreateWeather } from "@backend/modules/weather/weather.schema";

const weatherRepository = {
  findAll: (): Promise<WeatherDocument[]> => WeatherModel.find().exec(),

  findByCity: (city: string): Promise<WeatherDocument | null> =>
    WeatherModel.findOne({ city }).exec(),

  create: (data: CreateWeather): Promise<WeatherDocument> =>
    WeatherModel.create(data),
};

export { weatherRepository };
