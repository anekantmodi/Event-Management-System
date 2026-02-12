const express = require('express');
const { createOrder, getMyOrders, getAllOrders, updateOrderStatus } = require('../controllers/order.controller');
const { protect } = require('../middlewares/auth.middleware');
const { role } = require('../middlewares/role.middleware');

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/', protect, getMyOrders);
router.get('/all', protect, role('admin'), getAllOrders);
router.put('/:id/status', protect, role('admin'), updateOrderStatus);

module.exports = router;
