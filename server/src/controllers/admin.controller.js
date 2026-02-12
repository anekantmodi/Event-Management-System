const User = require('../models/User');
const Vendor = require('../models/Vendor');
const Product = require('../models/Product');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin)
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update user status (Activate/Deactivate)
// @route   PUT /api/admin/users/:id/status
// @access  Private (Admin)
exports.updateUserStatus = async (req, res) => {
    try {
        const { isActive } = req.body;
        const user = await User.findByIdAndUpdate(req.params.id, { isActive }, { new: true }).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all vendors
// @route   GET /api/admin/vendors
// @access  Private (Admin)
exports.getAllVendors = async (req, res) => {
    try {
        const vendors = await Vendor.find().populate('user', 'name email');
        res.json(vendors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Approve/Reject Vendor
// @route   PUT /api/admin/vendors/:id/status
// @access  Private (Admin)
exports.updateVendorStatus = async (req, res) => {
    try {
        const { status } = req.body; // approved, rejected
        const vendor = await Vendor.findByIdAndUpdate(req.params.id, { status }, { new: true });
        
        // If approved, maybe update User role? No, User role is already 'vendor'.
        // Just status update is enough.
        
        res.json(vendor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all products (for approval)
// @route   GET /api/admin/products
// @access  Private (Admin)
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find().populate('vendor', 'companyName');
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Approve/Reject Product
// @route   PUT /api/admin/products/:id/status
// @access  Private (Admin)
exports.updateProductStatus = async (req, res) => {
    try {
        const { approvalStatus } = req.body;
        const product = await Product.findByIdAndUpdate(req.params.id, { approvalStatus }, { new: true });
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
