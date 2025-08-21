import db from '../config/db.js';
import { body, validationResult } from 'express-validator';

export const validateLead = [
  body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
  body('email').isEmail().withMessage('Debe ser un email válido'),
  body('mensaje').notEmpty().withMessage('El mensaje es obligatorio'),
];

export const createLead = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { nombre, email, mensaje } = req.body;

  try {
    const [result] = await db.query(
      'INSERT INTO leads (nombre, email, mensaje) VALUES (?, ?, ?)',
      [nombre, email, mensaje]
    );
    res.status(201).json({ id: result.insertId, nombre, email, mensaje });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al crear el lead' });
  }
};

