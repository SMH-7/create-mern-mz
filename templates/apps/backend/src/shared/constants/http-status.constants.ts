const httpStatus = {
  ok: 200,
  created: 201,
  badRequest: 400,
  notFound: 404,
  conflict: 409,
  internalError: 500,
} as const;

type HttpCode = (typeof httpStatus)[keyof typeof httpStatus];

export { httpStatus };
export type { HttpCode };
