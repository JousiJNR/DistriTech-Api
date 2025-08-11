const users = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

let nextId = 1;

exports.register = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;
    if (!nombre || !email || !password) return res.status(400).json({ error: 'Faltan datos' });
    if (users.find(u => u.email === email)) return res.status(409).json({ error: 'Email ya registrado' });
    const hashed = await bcrypt.hash(password, 10);
    const user = { id: nextId++, nombre, email, password: hashed, role: 'user' };
    users.push(user);
    res.status(201).json({ message: 'Usuario registrado', user: { id: user.id, nombre: user.nombre, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: 'Error interno' });
  }
};

// Crear un usuario
exports.createUser = (req, res) => {
    console.log('Datos recibidos:', req.body);
    res.status(201).json({
        message: 'Usuario creado con éxito',
        data: req.body
    });
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Faltan datos' });
    const user = users.find(u => u.email === email);
    if (!user) return res.status(401).json({ error: 'Credenciales inválidas' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Credenciales inválidas' });
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '8h' });
    res.json({ message: 'Login exitoso', token, user: { id: user.id, nombre: user.nombre, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: 'Error interno' });
  }
};

exports.getProfile = (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
  res.json({ id: user.id, nombre: user.nombre, email: user.email, role: user.role });
};

exports.updateProfile = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    const { nombre, email, password } = req.body;
    if (nombre) user.nombre = nombre;
    if (email) user.email = email;
    if (password) user.password = await bcrypt.hash(password, 10);
    res.json({ message: 'Perfil actualizado', user: { id: user.id, nombre: user.nombre, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: 'Error interno' });
  }
};

// Obtener lista de usuarios
exports.getUsers = (req, res) => {
    res.json([
        { id: 1, name: 'Juan Pérez', email: 'juan@example.com' },
        { id: 2, name: 'María Gómez', email: 'maria@example.com' }
    ]);
};

exports.deleteUser = (req, res) => {
  const id = parseInt(req.params.id);
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Usuario no encontrado' });
  users.splice(idx, 1);
  res.json({ message: 'Usuario eliminado' });
};
