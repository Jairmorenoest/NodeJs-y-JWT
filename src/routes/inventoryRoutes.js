import { Router } from 'express';
import { listInventory, createInventory } from '../controllers/inventoryController.js';
import { auth, allowRoles } from '../middlewares/auth.js';

const r = Router();

r.get('/', auth, allowRoles('administrador','docente'), listInventory);
r.post('/', auth, allowRoles('administrador'), createInventory);

export default r;