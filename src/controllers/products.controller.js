import db from '../config/db.js';

export const listProducts = async (_req, res) => {
  const [rows] = await db.query('SELECT id, nombre, price, stock FROM productos ORDER BY id');
  res.json(rows);
};