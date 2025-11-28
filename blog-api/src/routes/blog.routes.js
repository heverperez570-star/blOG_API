import express from 'express';
import { upload } from '../middlewares/upload.middleware.js';
import { validateShema } from '../middlewares/validator.middleware.js';
import { createBlogSchema } from '../schemas/blog.schema.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

import { getBlogs, getBlog, addBlog, editBlog, removeBlog } from '../controllers/blog.controller.js';

const router = express.Router();

router.get('/blogs', getBlogs);
router.get('/blogs/:id', getBlog);
router.post('/', upload.single('image'), verifyToken ,validateShema(createBlogSchema),addBlog);
router.put('/:id', upload.single('image'), editBlog);
router.delete('/:id', removeBlog);

export default router;