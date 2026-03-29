import express, { type Express } from "express";
import cors from "cors";
import { weatherRoutes } from "@backend/modules/weather/weather.routes";
import { errorHandler } from "@backend/shared/middleware/error-handler.middleware";
import { apiRoutes } from "@backend/shared/constants/routes.constants";

const createApp = (): Express => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use(apiRoutes.weather, weatherRoutes);

  app.use(errorHandler);

  return app;
};

export { createApp };
