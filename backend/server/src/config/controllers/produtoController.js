import { db } from '../database.js';


export const ProductsController = {
getAll: async (req, res) => {
const items = await db.all('SELECT * FROM products');
res.json(items);
},


create: async (req, res) => {
const { name, price } = req.body;
await db.run('INSERT INTO products (name, price) VALUES (?, ?)', [name, price]);
res.json({ message: 'Product added' });
}
};