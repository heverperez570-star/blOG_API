import express from 'express';
import { getSubcategories, getSubcategory, addSubcategory, editSubcategory, removeSubcategory } from '../controllers/subcategory.controllers.js';
import multer from "multer";
import { validateShema } from '../middlewares/validator.middleware.js';
import { createSubcategorySchema } from '../schemas/subcategory.shema.js';


const router = express.Router();
const upload = multer();

router.get('/', getSubcategories);
router.get('/:id', getSubcategory);
router.post('/', addSubcategory);
router.put('/:id', editSubcategory);
router.delete('/:id', removeSubcategory);

export default router;