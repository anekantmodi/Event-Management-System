const express = require('express');
const { getUserProfile, addMembership, getMembership, extendMembership, cancelMembership, requestItem, getRequestedItems } = require('../controllers/user.controller');
const { protect } = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/profile', protect, getUserProfile);
router.post('/membership', protect, addMembership);
router.get('/membership', protect, getMembership);
router.post('/membership/extend', protect, extendMembership);
router.post('/membership/cancel', protect, cancelMembership);
router.post('/request-item', protect, requestItem);
router.get('/request-item', protect, getRequestedItems);

module.exports = router;
