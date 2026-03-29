import type { HttpCode } from "@backend/shared/constants/http-status.constants";

class AppError extends Error {
  public readonly httpCode: HttpCode;

  constructor(httpCode: HttpCode, description: string) {
    super(description);
    Object.setPrototypeOf(this, new.target.prototype);
    this.httpCode = httpCode;
    Error.captureStackTrace(this);
  }
}

export { AppError };
