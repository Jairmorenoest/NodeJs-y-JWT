import { Router } from 'express';
import { createUser, login } from '../controllers/userController.js';
import { auth, allowRoles } from '../middlewares/auth.js';

const r = Router();

r.post('/login', login);
r.post('/', auth, allowRoles('administrador'), createUser);

export default r;
