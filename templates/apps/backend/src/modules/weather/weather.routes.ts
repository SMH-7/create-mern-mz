import { Router, type IRouter } from "express";
import { weatherController } from "@backend/modules/weather/weather.controller";
import { validate } from "@backend/shared/middleware/validate";
import { createWeatherSchema } from "@backend/modules/weather/weather.schema";

const weatherRoutes: IRouter = Router();

weatherRoutes.get("/", weatherController.getAll);
weatherRoutes.get("/:city", weatherController.getByCity);
weatherRoutes.post(
  "/",
  validate(createWeatherSchema),
  weatherController.create,
);

export { weatherRoutes };
