import { createApp } from '@fastact/core';

async function bootstrap() {
  const app = await createApp();

  // Get the underlying Fastify instance
  const server = app.getServer();

  // You can now use the Fastify instance to register plugins, routes, etc.
  server.get('/health', async () => {
    return { status: 'ok' };
  });

  await app.start();
}

bootstrap();
