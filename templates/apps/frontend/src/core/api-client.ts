import { client } from "@frontend/generated/client.gen";
import { env } from "@frontend/shared/config/env";

client.setConfig({ baseUrl: env.apiUrl });
