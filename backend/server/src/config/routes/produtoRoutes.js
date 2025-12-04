import { Router } from 'express';
import { ProductsController } from '../controllers/products.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';


const router = Router();


router.get('/', authMiddleware, ProductsController.getAll);
router.post('/', authMiddleware, ProductsController.create);


export default router;