import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.js';
import { getCart, addItem, updateItem, removeItem, validateAdd, validateUpdateQty } from '../controllers/cart.controller.js';

const router = Router();

// Todas las rutas requieren autenticación
router.get('/:userId', getCart);
router.post('/:userId/add', validateAdd, addItem);
router.put('/:userId/item/:itemId', validateUpdateQty, updateItem);  // item singular
router.delete('/:userId/item/:itemId', removeItem);                    // item singular

export default router;
