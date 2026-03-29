import { writeFileSync } from "fs";
import {
  OpenAPIRegistry,
  OpenApiGeneratorV3,
} from "@asteasolutions/zod-to-openapi";
import { openapiConfig } from "@backend/shared/constants/openapi.constants";
import { apiRoutes } from "@backend/shared/constants/routes.constants";
import { httpStatus } from "@backend/shared/constants/http-status.constants";
import {
  createWeatherSchema,
  weatherResponseSchema,
} from "@backend/modules/weather/weather.schema";
import { errorResponseSchema } from "@backend/shared/schemas/error.schema";

const registry = new OpenAPIRegistry();

registry.registerPath({
  method: "get",
  path: apiRoutes.weather,
  operationId: "getAllWeather",
  responses: {
    [httpStatus.ok]: {
      description: "List of weather entries",
      content: {
        "application/json": { schema: weatherResponseSchema.array() },
      },
    },
  },
});

registry.registerPath({
  method: "post",
  path: apiRoutes.weather,
  operationId: "createWeather",
  request: {
    body: { content: { "application/json": { schema: createWeatherSchema } } },
  },
  responses: {
    [httpStatus.created]: {
      description: "Created",
      content: { "application/json": { schema: weatherResponseSchema } },
    },
    [httpStatus.badRequest]: {
      description: "Validation error",
      content: { "application/json": { schema: errorResponseSchema } },
    },
    [httpStatus.conflict]: {
      description: "Already exists",
      content: { "application/json": { schema: errorResponseSchema } },
    },
  },
});

registry.registerPath({
  method: "get",
  path: `${apiRoutes.weather}/{city}`,
  operationId: "getWeatherByCity",
  request: { params: createWeatherSchema.pick({ city: true }) },
  responses: {
    [httpStatus.ok]: {
      description: "Weather entry",
      content: { "application/json": { schema: weatherResponseSchema } },
    },
    [httpStatus.notFound]: {
      description: "Not found",
      content: { "application/json": { schema: errorResponseSchema } },
    },
  },
});

const generator = new OpenApiGeneratorV3(registry.definitions);
const spec = generator.generateDocument({
  openapi: openapiConfig.specVersion,
  info: { title: openapiConfig.title, version: openapiConfig.version },
  servers: [{ url: openapiConfig.serverUrl }],
});

writeFileSync(openapiConfig.outputPath, JSON.stringify(spec, null, 2));
