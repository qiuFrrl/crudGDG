import { Router } from 'express';
import { createTaskRouter } from './task.routes.js';
import { sendSuccess } from '../utils/sendSuccess.js';

export function createApiRouter() {
  const router = Router();

  router.get('/health', (req, res) => {
    sendSuccess(res, {
      statusCode: 200,
      message: 'Server berjalan normal',
      data: { status: 'ok' }
    });
  });

  router.use('/tasks', createTaskRouter());

  return router;
}
