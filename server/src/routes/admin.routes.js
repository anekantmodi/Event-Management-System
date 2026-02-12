const express = require('express');
const { 
    getAllUsers, updateUserStatus, 
    getAllVendors, updateVendorStatus, 
    getAllProducts, updateProductStatus 
} = require('../controllers/admin.controller');
const { protect } = require('../middlewares/auth.middleware');
const { role } = require('../middlewares/role.middleware');

const router = express.Router();

// All routes are protected and admin only
router.use(protect);
router.use(role('admin'));

router.get('/users', getAllUsers);
router.put('/users/:id/status', updateUserStatus);

router.get('/vendors', getAllVendors);
router.put('/vendors/:id/status', updateVendorStatus);

router.get('/products', getAllProducts);
router.put('/products/:id/status', updateProductStatus);

module.exports = router;
