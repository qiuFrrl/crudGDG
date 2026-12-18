import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { getEnv } from './config/env.js';
import { createApiRouter } from './routes/index.js';
import { notFoundHandler } from './middlewares/notFoundHandler.js';
import { errorHandler } from './middlewares/errorHandler.js';

export function createApp() {
  const app = express();
  const { corsOrigin } = getEnv();
  const currentDir = path.dirname(fileURLToPath(import.meta.url));
  const frontendDir = path.resolve(currentDir, '../../frontend');

  app.use(cors({ origin: corsOrigin }));
  app.use(express.json({ limit: '16kb' }));
  app.use(express.static(frontendDir));
  app.use('/api', createApiRouter());
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
