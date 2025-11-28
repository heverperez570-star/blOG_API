import express, { Router } from 'express';
import { login, logout } from '../controllers/auth.controller.js';
import {upload} from '../middlewares/upload.middleware.js';
import { verifyPassword } from '../middlewares/auth.middleware.js';
import { validateShema } from '../middlewares/validator.middleware.js';
import { loginSchema } from '../controllers/auth.controller.js';

const router = express.Router();

router.post("/login", upload.none(), validateShema(loginSchema), login);
router.post("/logout", upload.none(), verifyPassword, logout)

