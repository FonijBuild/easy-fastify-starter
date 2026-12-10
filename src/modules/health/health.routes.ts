import type { FastifyPluginAsync } from "fastify";

const healthResponseSchema = {
  type: "object",
  required: ["status"],
  properties: {
    status: {
      type: "string",
      enum: ["ok"],
    },
  },
  additionalProperties: false,
};

const healthRoutes: FastifyPluginAsync = async (fastify) => {
  // Liveness: Is the process alive?
  fastify.get(
    "/live",
    {
      config: {
        rateLimit: false,
      },
      schema: {
        response: {
          200: healthResponseSchema,
        },
      },
    },
    async () => {
      return { status: "ok" };
    },
  );

  // Readiness: Can the application receive traffic?
  fastify.get(
    "/ready",
    {
      config: {
        rateLimit: false,
      },
      schema: {
        response: {
          200: healthResponseSchema,
        },
      },
    },
    async () => {
      return { status: "ok" };
    },
  );
};

export default healthRoutes;
