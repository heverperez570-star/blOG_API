import express from 'express';
import { getUsers, getUser, addUser, editUser, removeUser } from '../controllers/user.controller.js';
import { upload } from '../middlewares/upload.middleware.js';
import { validateShema } from '../middlewares/validator.middleware.js';
import { createUsuarioSchema } from '../schemas/usuario.shema.js';

const router = express.Router();

router.get('/', getUsers);
router.get('/:id', getUser);
router.post('/',upload.none(), validateShema(createUsuarioSchema), addUser);
router.put('/:id', editUser);
router.delete('/:id', removeUser);

export default router;
