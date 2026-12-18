import { getEnv } from '../config/env.js';
import { AppError } from '../utils/AppError.js';
import { sendError } from '../utils/sendError.js';

export function errorHandler(err, req, res, next) {
  const { isProduction } = getEnv();

  if (err instanceof AppError) {
    return sendError(res, { statusCode: err.statusCode, message: err.message, errors: err.errors });
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return sendError(res, { statusCode: 400, message: 'Format JSON tidak valid', errors: [] });
  }

  if (!isProduction) {
    console.error(err);
  }

  return sendError(res, {
    statusCode: 500,
    message: isProduction ? 'Terjadi kesalahan pada server' : err.message || 'Terjadi kesalahan pada server',
    errors: []
  });
}
