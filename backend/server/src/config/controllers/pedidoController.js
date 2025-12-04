import { db } from '../database.js';


export const OrdersController = {
getAll: async (req, res) => {
const orders = await db.all('SELECT * FROM orders');
res.json(orders);
},


create: async (req, res) => {
const { client_id, product_id, quantity } = req.body;
await db.run(
'INSERT INTO orders (client_id, product_id, quantity) VALUES (?, ?, ?)',
[client_id, product_id, quantity]
);
res.json({ message: 'Order placed' });
}
};