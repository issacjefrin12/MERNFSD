import { Router } from 'express';
import {
  addUser,
  getAllUsers,
  getAUser,
  updateUser,
  deleteUser
} from '../controller/userController.js';

const router = Router();

router.route('/')
  .post(addUser)
  .get(getAllUsers);

router.route('/:id')
  .get(getAUser)
  .patch(updateUser)
  .delete(deleteUser);

export default router;
