import { z } from "zod";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";

extendZodWithOpenApi(z);

const createWeatherSchema = z
  .object({
    city: z.string(),
    temperature: z.number(),
    description: z.string(),
  })
  .openapi("CreateWeatherRequest");

const weatherResponseSchema = z
  .object({
    id: z.string(),
    city: z.string(),
    temperature: z.number(),
    description: z.string(),
    createdAt: z.string().datetime(),
  })
  .openapi("WeatherResponse");

type Weather = z.infer<typeof weatherResponseSchema>;
type CreateWeather = z.infer<typeof createWeatherSchema>;

export { createWeatherSchema, weatherResponseSchema };
export type { Weather, CreateWeather };
