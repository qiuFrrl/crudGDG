export function sendError(res, { statusCode = 500, message = 'Terjadi kesalahan server', errors = [] }) {
  return res.status(statusCode).json({
    success: false,
    message,
    errors
  });
}
