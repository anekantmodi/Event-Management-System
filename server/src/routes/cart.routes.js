const express = require('express');
const { getCart, addToCart, removeFromCart } = require('../controllers/cart.controller');
const { protect } = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', protect, getCart);
router.post('/', protect, addToCart);
router.delete('/:itemId', protect, removeFromCart);

module.exports = router;
