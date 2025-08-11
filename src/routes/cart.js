const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');

router.post('/:userId/add', cartController.addToCart);
router.get('/:userId', cartController.getCart);
router.delete('/:userId/item/:productId', cartController.removeItem);
router.delete('/:userId/empty', cartController.emptyCart);

module.exports = router;
