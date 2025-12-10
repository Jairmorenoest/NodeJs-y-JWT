import { db } from '../db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function createUser(req, res) {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) return res.status(400).json({ msg: 'Faltan campos' });
    if (!['administrador','docente'].includes(role)) return res.status(400).json({ msg:'Rol inválido' });

    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10');
    const hash = await bcrypt.hash(password, saltRounds);

    await db.query('INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)', [name,email,hash,role]);
    res.status(201).json({ msg: 'Usuario creado' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ msg: 'Email ya existe' });
    res.status(500).json({ msg: err.message });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) return res.status(400).json({ msg: 'Credenciales inválidas' });

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ msg: 'Credenciales inválidas' });

    const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '8h' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
}