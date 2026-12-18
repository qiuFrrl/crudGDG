import { findTaskById } from '../services/findTaskById.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/sendSuccess.js';

export const getTaskById = asyncHandler(async (req, res) => {
  const task = findTaskById(req.taskId);

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Detail task berhasil diambil',
    data: task
  });
});
