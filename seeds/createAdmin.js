import bcrypt from 'bcryptjs';
import mysql from 'mysql2/promise';

const conn = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "12345678",
  database: "inventario_db"
});

const pass = await bcrypt.hash("admin123", 10);

await conn.execute(
  "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)",
  ["Administrador", "admin@example.com", pass, "administrador"]
);

console.log("Administrador creado!");
process.exit();