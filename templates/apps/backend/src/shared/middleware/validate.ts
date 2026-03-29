import type { Request, Response, NextFunction } from "express";
import type { ZodSchema } from "zod";

const validate =
  (schema: ZodSchema) =>
  (request: Request, _response: Response, next: NextFunction) => {
    const parsed = schema.safeParse(request.body);
    if (parsed.success) {
      request.body = parsed.data;
      next();
      return;
    }
    next(parsed.error);
  };

export { validate };
