// src/controllers/users.controller.js
import db from "../config/db.js";

// Obtener usuarios
export const getUsers = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM usuarios");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
};

// Crear usuario
export const createUser = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;
    const [result] = await db.query(
      "INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)",
      [nombre, email, password]
    );

    res.json({ id: result.insertId, nombre, email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al crear usuario" });
  }
};


