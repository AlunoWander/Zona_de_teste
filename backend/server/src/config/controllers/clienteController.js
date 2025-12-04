import { db } from '../database.js';


export const ClientsController = {
getAll: async (req, res) => {
const clients = await db.all('SELECT * FROM clients');
res.json(clients);
},


create: async (req, res) => {
const { name, phone } = req.body;
await db.run('INSERT INTO clients (name, phone) VALUES (?, ?)', [name, phone]);
res.json({ message: 'Client created' });
}
};