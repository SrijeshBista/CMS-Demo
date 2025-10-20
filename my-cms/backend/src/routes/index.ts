import { Router } from 'express';
import AuthController from '../controllers/auth';
import PostsController from '../controllers/posts';
import PagesController from '../controllers/pages';

const router = Router();

router.post('/auth/login', AuthController.login);
router.post('/auth/register', AuthController.register);
router.get('/posts', PostsController.getAllPosts);
router.post('/posts', PostsController.createPost);
router.put('/posts/:id', PostsController.updatePost);
router.delete('/posts/:id', PostsController.deletePost);
router.get('/pages', PagesController.getAllPages);
router.post('/pages', PagesController.createPage);
router.put('/pages/:id', PagesController.updatePage);

export default router;