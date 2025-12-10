import { db } from '../db.js';

export async function createBrand(req,res){
  const { name } = req.body;
  await db.query('INSERT INTO brands (name) VALUES (?)', [name]);
  res.status(201).json({ msg: 'Marca creada' });
}

export async function createStatus(req,res){
  const { name } = req.body;
  await db.query('INSERT INTO equipment_status (name) VALUES (?)', [name]);
  res.status(201).json({ msg: 'Estado creado' });
}

export async function createType(req,res){
  const { name } = req.body;
  await db.query('INSERT INTO equipment_types (name) VALUES (?)', [name]);
  res.status(201).json({ msg: 'Tipo creado' });
}