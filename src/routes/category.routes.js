import express from "express";
import { getCategories, getCategory, addCategory, editCategory, removeCategory } from '../controllers/category.controller.js';
import multer from "multer";
import { validateShema } from '../middlewares/validator.middleware.js';
import { createCategorySchema } from '../schemas/category.schema.js';

const router = express.Router();
const upload = multer();

router.get('/', getCategories);
router.get('/:id', getCategory);
router.post('/',upload.none(), validateShema(createCategorySchema), addCategory);
router.put('/:id',upload.none(), editCategory);
router.delete('/:id', removeCategory);

export default router;