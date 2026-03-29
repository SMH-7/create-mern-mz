import { z } from "zod";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";

extendZodWithOpenApi(z);

const errorResponseSchema = z
  .object({
    message: z.string(),
  })
  .openapi("ErrorResponse");

export { errorResponseSchema };
