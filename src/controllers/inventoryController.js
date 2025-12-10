import { db } from '../db.js';

export async function listInventory(req,res){
  const [rows] = await db.query(`
    SELECT i.*, b.name AS brand, t.name AS type, s.name AS status
    FROM inventory i
    LEFT JOIN brands b ON i.brand_id = b.id
    LEFT JOIN equipment_types t ON i.type_id = t.id
    LEFT JOIN equipment_status s ON i.status_id = s.id
  `);
  res.json(rows);
}

export async function createInventory(req,res){
  const { serial, modelo, descripcion, brand_id, type_id, status_id, fecha_compra, valor } = req.body;
  await db.query('INSERT INTO inventory (serial,modelo,descripcion,brand_id,type_id,status_id,fecha_compra,valor) VALUES (?,?,?,?,?,?,?,?)',
    [serial,modelo,descripcion,brand_id,type_id,status_id,fecha_compra || null, valor || null]);
  res.status(201).json({ msg: 'Inventario creado' });
}