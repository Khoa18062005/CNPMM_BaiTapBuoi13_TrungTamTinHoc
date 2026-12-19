const env = require('./config/env');
const app = require('./app');

const server = app.listen(env.port, env.host, () => {
  console.log(
    `[training-center-api] Server is running at http://${env.host}:${env.port} (${env.nodeEnv})`
  );
});

const shutdown = (signal) => {
  console.log(`\n[training-center-api] Received ${signal}. Shutting down gracefully...`);
  server.close((err) => {
    if (err) {
      console.error('[training-center-api] Error while closing server:', err);
      process.exit(1);
    }
    console.log('[training-center-api] HTTP server closed cleanly.');
    process.exit(0);
  });

  setTimeout(() => {
    console.error('[training-center-api] Forced shutdown after timeout.');
    process.exit(1);
  }, 10000).unref();
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('unhandledRejection', (reason) => {
  console.error('[Unhandled Rejection]', reason);
  shutdown('unhandledRejection');
});
process.on('uncaughtException', (err) => {
  console.error('[Uncaught Exception]', err);
  shutdown('uncaughtException');
});
