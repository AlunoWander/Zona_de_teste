import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import clientsRoutes from './routes/clients.routes.js';
import productsRoutes from './routes/products.routes.js';
import ordersRoutes from './routes/orders.routes.js';
import swaggerUi from 'swagger-ui-express';
import swaggerJson from './swagger/swagger.json' assert { type: 'json' };


const app = express();
app.use(cors());
app.use(express.json());


app.use('/auth', authRoutes);
app.use('/clients', clientsRoutes);
app.use('/products', productsRoutes);
app.use('/orders', ordersRoutes);


app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerJson));


app.listen(3000, () => console.log('Server running at http://localhost:3000'));