import { findAllTasks } from '../services/findAllTasks.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/sendSuccess.js';

export const getAllTasks = asyncHandler(async (req, res) => {
  const { status, search, priority } = req.query;
  const tasks = findAllTasks({ status, search, priority });

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Daftar task berhasil diambil',
    data: tasks
  });
});
