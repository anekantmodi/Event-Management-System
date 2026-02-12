const Product = require('../models/Product');
const Vendor = require('../models/Vendor');

// @desc    Create a product
// @route   POST /api/vendors/products
// @access  Private (Vendor only)
exports.createProduct = async (req, res) => {
    try {
        const { name, description, price, stock } = req.body;

        const vendor = await Vendor.findOne({ user: req.session.user.id });
        if (!vendor) {
            return res.status(404).json({ message: 'Vendor profile not found' });
        }
        
        if (vendor.status !== 'approved') {
            return res.status(403).json({ message: 'Vendor account not approved yet' });
        }

        // Get image path if file was uploaded
        const imageUrl = req.file ? `/uploads/products/${req.file.filename}` : null;

        const product = await Product.create({
            vendor: vendor._id,
            name,
            description,
            price,
            stock,
            imageUrl,
            approvalStatus: 'pending' // Products need approval
        });

        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// @desc    Get vendor products
// @route   GET /api/vendors/products
// @access  Private (Vendor only)
exports.getVendorProducts = async (req, res) => {
    try {
        const vendor = await Vendor.findOne({ user: req.session.user.id });
        if (!vendor) {
            return res.status(404).json({ message: 'Vendor profile not found' });
        }

        const products = await Product.find({ vendor: vendor._id });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update stock
// @route   PUT /api/vendors/products/:id/stock
// @access  Private (Vendor only)
exports.updateStock = async (req, res) => {
    try {
        const { stock } = req.body;
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        // Verify ownership
        const vendor = await Vendor.findOne({ user: req.session.user.id });
        if (product.vendor.toString() !== vendor._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        product.stock = stock;
        await product.save();

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get vendor status
// @route   GET /api/vendors/status
// @access  Private
exports.getVendorStatus = async (req, res) => {
    try {
        const vendor = await Vendor.findOne({ user: req.session.user.id });
        res.json(vendor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
