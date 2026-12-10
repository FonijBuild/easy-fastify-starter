import { buildApp } from "./app.js";
import { env } from "./config/env.js";

const app = buildApp();

let shuttingDown = false;

async function shutdown(signal: NodeJS.Signals) {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;

  app.log.info({ signal }, "Shutdown signal received");

  try {
    await app.close();

    app.log.info("Application shut down successfully");
  } catch (error) {
    app.log.error({ err: error }, "Error during application shutdown");

    process.exitCode = 1;
  }
}

// Handle container and operating-system termination signals.
process.once("SIGINT", () => {
  void shutdown("SIGINT");
});

process.once("SIGTERM", () => {
  void shutdown("SIGTERM");
});

try {
  const address = await app.listen({
    host: env.HOST,
    port: env.PORT,
  });

  app.log.info({ address }, "HTTP server listening");
} catch (error) {
  app.log.fatal({ err: error }, "Failed to start HTTP server");

  await app.close().catch((closeError) => {
    app.log.error({ err: closeError }, "Failed to close application");
  });

  process.exitCode = 1;
}
