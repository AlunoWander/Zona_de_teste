import { Router } from 'express';
import { OrdersController } from '../controllers/orders.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';


const router = Router();


router.get('/', authMiddleware, OrdersController.getAll);
router.post('/', authMiddleware, OrdersController.create);


export default router;