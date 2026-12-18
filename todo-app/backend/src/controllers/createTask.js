import { insertTask } from '../services/insertTask.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/sendSuccess.js';

export const createTask = asyncHandler(async (req, res) => {
  const task = insertTask(req.validatedTask);

  return sendSuccess(res, {
    statusCode: 201,
    message: 'Task berhasil dibuat',
    data: task
  });
});
