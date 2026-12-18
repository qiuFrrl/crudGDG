import { switchTaskStatus } from '../services/switchTaskStatus.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/sendSuccess.js';

export const toggleTask = asyncHandler(async (req, res) => {
  const task = switchTaskStatus(req.taskId);

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Status task berhasil diubah',
    data: task
  });
});
