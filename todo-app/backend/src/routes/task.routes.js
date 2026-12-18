import { Router } from 'express';
import { getAllTasks } from '../controllers/getAllTasks.js';
import { getTaskById } from '../controllers/getTaskById.js';
import { createTask } from '../controllers/createTask.js';
import { updateTask } from '../controllers/updateTask.js';
import { toggleTask } from '../controllers/toggleTask.js';
import { deleteTask } from '../controllers/deleteTask.js';
import { validateTaskId } from '../middlewares/validateTaskId.js';
import { validateTaskBody } from '../middlewares/validateTaskBody.js';

export function createTaskRouter() {
  const router = Router();

  router.get('/', getAllTasks);
  router.get('/:id', validateTaskId, getTaskById);
  router.post('/', validateTaskBody, createTask);
  router.put('/:id', validateTaskId, validateTaskBody, updateTask);
  router.patch('/:id/toggle', validateTaskId, toggleTask);
  router.delete('/:id', validateTaskId, deleteTask);

  return router;
}
