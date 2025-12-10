import express from 'express';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js';
import invRoutes from './routes/inventoryRoutes.js';
import catRoutes from './routes/catalogRoutes.js';

dotenv.config();
const app = express();
app.use(express.json());

app.use('/api/auth', userRoutes);
app.use('/api/inventario', invRoutes); 
app.use('/api/catalog', catRoutes);   

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Server listening on ${PORT}`));