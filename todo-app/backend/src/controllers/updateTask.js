import { modifyTask } from '../services/modifyTask.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/sendSuccess.js';

export const updateTask = asyncHandler(async (req, res) => {
  const task = modifyTask(req.taskId, req.validatedTask);

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Task berhasil diperbarui',
    data: task
  });
});
