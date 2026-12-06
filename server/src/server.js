import { connectDB, disconnectDB } from './config/db.js';
import { env, validateServerEnv } from './config/env.js';
import { createApp } from './app.js';

async function startServer() {
  try {
    validateServerEnv();
    await connectDB();

    const app = createApp();
    const server = app.listen(env.PORT, () => {
      console.log(`Server listening on port ${env.PORT} (${env.NODE_ENV})`);
    });

    const shutdown = async (signal) => {
      console.log(`\n${signal} received. Shutting down gracefully...`);
      server.close(async () => {
        await disconnectDB();
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

startServer();
