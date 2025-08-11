const orders = require('../models/Order');
const carts = require('../models/Cart');
let nextOrderId = 1;

exports.createOrder = (req, res) => {
  const userId = parseInt(req.body.userId);
  if (!userId) return res.status(400).json({ error: 'Falta userId' });
  const cart = carts.find(c => c.userId === userId);
  if (!cart || cart.items.length === 0) return res.status(400).json({ error: 'Carrito vacío' });
  const order = { id: nextOrderId++, userId, items: cart.items, status: 'pending', createdAt: new Date() };
  orders.push(order);
  cart.items = []; // vaciar carrito al crear pedido
  res.status(201).json({ message: 'Pedido creado', order });
};

exports.listUserOrders = (req, res) => {
  const userId = parseInt(req.params.userId);
  const userOrders = orders.filter(o => o.userId === userId);
  res.json(userOrders);
};

exports.getOrder = (req, res) => {
  const id = parseInt(req.params.id);
  const o = orders.find(x => x.id === id);
  if (!o) return res.status(404).json({ error: 'Pedido no encontrado' });
  res.json(o);
};
