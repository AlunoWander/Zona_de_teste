import { Router } from 'express';
import { ClientsController } from '../controllers/clients.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';


const router = Router();


router.get('/', authMiddleware, ClientsController.getAll);
router.post('/', authMiddleware, ClientsController.create);


export default router;