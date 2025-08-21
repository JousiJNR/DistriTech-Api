import db from '../config/db.js';
import { body, validationResult } from 'express-validator';

async function getOrCreateOpenCart(userId) {
  const [carts] = await db.query('SELECT * FROM carritos WHERE user_id=? AND status="OPEN"', [userId]);
  if (carts.length) return carts[0];
  const [r] = await db.query('INSERT INTO carritos (user_id, status) VALUES (?, "OPEN")', [userId]);
  return { id: r.insertId, user_id: userId, status: 'OPEN' };
}

export const getCart = async (req, res) => {
  const userId = Number(req.params.userId);
  const cart = await getOrCreateOpenCart(userId);

  const [items] = await db.query(`
    SELECT ci.id, ci.product_id, p.nombre, ci.quantity, ci.price_at_add,
           (ci.quantity * ci.price_at_add) AS subtotal
      FROM carrito_items ci
      JOIN productos p ON p.id = ci.product_id
     WHERE ci.cart_id=?`, [cart.id]);

  const total = items.reduce((s, it) => s + Number(it.subtotal), 0);
  res.json({ cartId: cart.id, items, total });
};

export const validateAdd = [
  body('productId').isInt({ gt: 0 }),
  body('quantity').isInt({ gt: 0 })
];

export const addItem = async (req, res) => {
  const userId = Number(req.params.userId);
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { productId, quantity } = req.body;
  const cart = await getOrCreateOpenCart(userId);

  const [productRows] = await db.query('SELECT id, price, stock FROM productos WHERE id=?', [productId]);
  const product = productRows[0];
  if (!product) return res.status(404).json({ error: 'Producto no existe' });
  if (quantity > product.stock) return res.status(400).json({ error: 'Stock insuficiente' });

  const [existsRows] = await db.query('SELECT id, quantity FROM carrito_items WHERE cart_id=? AND product_id=?', [cart.id, productId]);
  const exists = existsRows[0];

  if (exists) {
    const newQty = exists.quantity + quantity;
    if (newQty > product.stock) return res.status(400).json({ error: 'Stock insuficiente' });
    await db.query('UPDATE carrito_items SET quantity=? WHERE id=?', [newQty, exists.id]);
  } else {
    await db.query(
      'INSERT INTO carrito_items (cart_id, product_id, quantity, price_at_add) VALUES (?,?,?,?)',
      [cart.id, productId, quantity, product.price]
    );
  }
  res.status(201).json({ ok: true });
};

export const validateUpdateQty = [ body('quantity').isInt({ gt: 0 }) ];

export const updateItem = async (req, res) => {
  const itemId = Number(req.params.itemId);
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const [itemRows] = await db.query('SELECT * FROM carrito_items WHERE id=?', [itemId]);
  const item = itemRows[0];
  if (!item) return res.status(404).json({ error: 'Item no existe' });

  const [productRows] = await db.query('SELECT stock FROM productos WHERE id=?', [item.product_id]);
  const product = productRows[0];
  if (!product) return res.status(404).json({ error: 'Producto no existe' });

  const { quantity } = req.body;
  if (quantity > product.stock) return res.status(400).json({ error: 'Stock insuficiente' });

  await db.query('UPDATE carrito_items SET quantity=? WHERE id=?', [quantity, itemId]);
  res.json({ ok: true });
};

export const removeItem = async (req, res) => {
  const itemId = Number(req.params.itemId);
  await db.query('DELETE FROM carrito_items WHERE id=?', [itemId]);
  res.status(204).end();
};
