import { removeTask } from '../services/removeTask.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/sendSuccess.js';

export const deleteTask = asyncHandler(async (req, res) => {
  const task = removeTask(req.taskId);

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Task berhasil dihapus',
    data: task
  });
});
