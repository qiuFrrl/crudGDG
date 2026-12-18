import { AppError } from '../utils/AppError.js';

export function validateTaskId(req, res, next) {
  const { id } = req.params;

  if (!/^[1-9]\d*$/.test(id)) {
    return next(
      new AppError('Parameter id tidak valid', 400, [
        { field: 'id', message: 'ID task harus berupa bilangan bulat positif' }
      ])
    );
  }

  req.taskId = Number(id);
  return next();
}
