import { env } from "@backend/shared/config/env";
import { createApp } from "@backend/core/app";
import { connectDatabase } from "@backend/core/database";

const start = async () => {
  await connectDatabase();
  const app = createApp();
  app.listen(env.port, () => console.log(`Server running on port ${env.port}`));
};

start().catch(console.error);
