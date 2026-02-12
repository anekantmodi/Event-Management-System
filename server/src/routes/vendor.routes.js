const express = require('express');
const { createProduct, getVendorProducts, updateStock, getVendorStatus } = require('../controllers/vendor.controller');
const { protect } = require('../middlewares/auth.middleware');
const { role } = require('../middlewares/role.middleware');
const upload = require('../middleware/upload.middleware');

const router = express.Router();

router.post('/products', protect, role('vendor'), upload.single('image'), createProduct);
router.get('/products', protect, role('vendor'), getVendorProducts);
router.put('/products/:id/stock', protect, role('vendor'), updateStock);
router.get('/status', protect, role('vendor', 'admin'), getVendorStatus);

module.exports = router;

