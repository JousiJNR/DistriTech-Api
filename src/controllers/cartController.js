// src/controllers/cartController.js

const addToCart = (req, res) => {
  res.send(`Producto agregado para el usuario ${req.params.userId}`);
};

const getCart = (req, res) => {
  res.send(`Carrito de usuario ${req.params.userId}`);
};

const removeItem = (req, res) => {
  res.send(`Producto ${req.params.productId} eliminado del carrito de usuario ${req.params.userId}`);
};

const emptyCart = (req, res) => {
  res.send(`Carrito del usuario ${req.params.userId} vaciado`);
};

module.exports = {
  addToCart,
  getCart,
  removeItem,
  emptyCart
};
