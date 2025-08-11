const products = require('../models/Product');

let nextProductId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;

exports.listAll = (req, res) => res.json(products);

exports.getById = (req, res) => {
  const id = parseInt(req.params.id);
  const p = products.find(x => x.id === id);
  if (!p) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(p);
};

exports.create = (req, res) => {
  const { name, description, price, stock } = req.body;
  if (!name || price == null) return res.status(400).json({ error: 'Faltan datos' });
  const product = { id: nextProductId++, name, description: description || '', price, stock: stock || 0 };
  products.push(product);
  res.status(201).json({ message: 'Producto creado', product });
};

exports.update = (req, res) => {
  const id = parseInt(req.params.id);
  const p = products.find(x => x.id === id);
  if (!p) return res.status(404).json({ error: 'Producto no encontrado' });
  const { name, description, price, stock } = req.body;
  if (name) p.name = name;
  if (description) p.description = description;
  if (price != null) p.price = price;
  if (stock != null) p.stock = stock;
  res.json({ message: 'Producto actualizado', product: p });
};

exports.delete = (req, res) => {
  const id = parseInt(req.params.id);
  const idx = products.findIndex(x => x.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Producto no encontrado' });
  products.splice(idx, 1);
  res.json({ message: 'Producto eliminado' });
};
