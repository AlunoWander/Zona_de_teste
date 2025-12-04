import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/jwt.js';
import { db } from '../database.js';


export const AuthController = {
register: async (req, res) => {
const { email, password } = req.body;
const hashed = bcrypt.hashSync(password, 10);


try {
await db.run('INSERT INTO users (email, password) VALUES (?, ?)', [email, hashed]);
res.json({ message: 'User created' });
} catch (err) {
res.status(400).json({ error: 'Email already exists' });
}
},


login: async (req, res) => {
const { email, password } = req.body;
const user = await db.get('SELECT * FROM users WHERE email = ?', [email]);


if (!user || !bcrypt.compareSync(password, user.password)) {
return res.status(401).json({ error: 'Invalid credentials' });
}


const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1h' });


res.json({ token });
}
};