import { getEnv } from './config/env.js';
import { migrate } from './db/migrate.js';
import { createApp } from './app.js';

export function startServer() {
  const { port } = getEnv();
  migrate();

  const app = createApp();
  app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
  });
}

startServer();
