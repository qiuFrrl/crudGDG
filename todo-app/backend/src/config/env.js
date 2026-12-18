import 'dotenv/config';

export function getEnv() {
  const port = Number(process.env.PORT) || 3000;
  const nodeEnv = process.env.NODE_ENV || 'development';
  const dbPath = process.env.DB_PATH || './data/todo.db';
  const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:3000';

  return {
    port,
    nodeEnv,
    isProduction: nodeEnv === 'production',
    dbPath,
    corsOrigin
  };
}
