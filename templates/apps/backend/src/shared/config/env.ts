import dotenv from "dotenv";
dotenv.config();

const required = (key: string): string => {
  const value = process.env[key];
  if (!value) throw new Error(`Missing required env var: ${key}`);
  return value;
};

const env = {
  mongodbUri: required("MONGODB_URI"),
  port: Number(required("PORT")),
  nodeEnv: required("NODE_ENV"),
};

export { env };
