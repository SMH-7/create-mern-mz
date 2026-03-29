import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { AppError } from "@backend/shared/utils/app-error";
import { httpStatus } from "@backend/shared/constants/http-status.constants";

const errorHandler = (
  error: Error,
  _request: Request,
  response: Response,
  _next: NextFunction,
) => {
  if (error instanceof ZodError) {
    response.status(httpStatus.badRequest).json({
      message: "Validation error",
      errors: error.issues.map((e) => ({
        path: e.path.join("."),
        message: e.message,
      })),
    });
    return;
  }
  if (error instanceof AppError) {
    response.status(error.httpCode).json({ message: error.message });
    return;
  }
  response
    .status(httpStatus.internalError)
    .json({ message: "Internal server error" });
};

export { errorHandler };
