import type { Request, Response } from "express";
import { weatherService } from "@backend/modules/weather/weather.service";
import { httpStatus } from "@backend/shared/constants/http-status.constants";

const weatherController = {
  getAll: async (_request: Request, response: Response) => {
    const data = await weatherService.getAll();
    response.status(httpStatus.ok).json(data);
  },

  getByCity: async (request: Request<{ city: string }>, response: Response) => {
    const data = await weatherService.getByCity(request.params.city);
    response.status(httpStatus.ok).json(data);
  },

  create: async (request: Request, response: Response) => {
    const data = await weatherService.create(request.body);
    response.status(httpStatus.created).json(data);
  },
};

export { weatherController };
