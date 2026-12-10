import { envSchema, type JSONSchemaType } from "env-schema";

interface Env {
  NODE_ENV: "development" | "test" | "production";
  HOST: string;
  PORT: number;
  LOG_LEVEL: "fatal" | "error" | "warn" | "info" | "debug" | "trace" | "silent";
  CORS_ORIGINS: string;
  TRUST_PROXY: string;
  RATE_LIMIT_MAX: number;
  RATE_LIMIT_WINDOW: string;
}

const schema: JSONSchemaType<Env> = {
  type: "object",
  required: [
    "NODE_ENV",
    "HOST",
    "PORT",
    "LOG_LEVEL",
    "CORS_ORIGINS",
    "TRUST_PROXY",
    "RATE_LIMIT_MAX",
    "RATE_LIMIT_WINDOW",
  ],
  properties: {
    NODE_ENV: {
      type: "string",
      enum: ["development", "test", "production"],
      default: "development",
    },

    HOST: {
      type: "string",
      default: "0.0.0.0",
    },

    PORT: {
      type: "integer",
      minimum: 1,
      maximum: 65535,
      default: 3000,
    },

    LOG_LEVEL: {
      type: "string",
      enum: ["fatal", "error", "warn", "info", "debug", "trace", "silent"],
      default: "info",
    },

    CORS_ORIGINS: {
      type: "string",
      default: "",
    },

    TRUST_PROXY: {
      type: "string",
      default: "",
    },

    RATE_LIMIT_MAX: {
      type: "integer",
      minimum: 1,
      default: 100,
    },

    RATE_LIMIT_WINDOW: {
      type: "string",
      default: "1 minute",
    },
  },
};

export const env = envSchema<Env>({
  schema,
  dotenv: process.env.NODE_ENV !== "production",
});
