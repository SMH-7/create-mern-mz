import { AppError } from "@backend/shared/utils/app-error";
import { httpStatus } from "@backend/shared/constants/http-status.constants";

const weatherErrors = {
  notFound: (city: string) =>
    new AppError(httpStatus.notFound, `City "${city}" not found`),
  alreadyExists: (city: string) =>
    new AppError(httpStatus.conflict, `City "${city}" already exists`),
};

export { weatherErrors };
