import mongoose from "mongoose";
import { env } from "@backend/shared/config/env";

const connectDatabase = async () => {
  await mongoose.connect(env.mongodbUri);
};

export { connectDatabase };
