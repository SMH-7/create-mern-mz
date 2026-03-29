const required = (key: string): string => {
  const value = import.meta.env[key];
  if (!value) throw new Error(`Missing required env var: ${key}`);
  return value;
};

const env = {
  apiUrl: required("VITE_API_URL"),
};

export { env };
