import { Router } from 'express';
import { createBrand, createStatus, createType } from '../controllers/catalogController.js';
import { auth, allowRoles } from '../middlewares/auth.js';

const r = Router();

r.post('/brands', auth, allowRoles('administrador'), createBrand);
r.post('/status', auth, allowRoles('administrador'), createStatus);
r.post('/types', auth, allowRoles('administrador'), createType);

export default r;