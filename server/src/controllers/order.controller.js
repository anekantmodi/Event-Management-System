const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Checkout / Create Order
// @route   POST /api/orders
// @access  Private
exports.createOrder = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.session.user.id }).populate('items.product');
        
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        let totalAmount = 0;
        const orderItems = [];

        // Validate stock and calculate total
        for (const item of cart.items) {
            const product = await Product.findById(item.product._id);
            if (!product || product.stock < item.quantity) {
                return res.status(400).json({ message: `Product ${product ? product.name : 'Unknown'} is out of stock or insufficient quantity` });
            }
            totalAmount += item.quantity * product.price;
            orderItems.push({
                product: product._id,
                quantity: item.quantity,
                price: product.price
            });
        }

        // Deduct stock
        for (const item of orderItems) {
            await Product.findByIdAndUpdate(item.product, {
                $inc: { stock: -item.quantity }
            });
        }

        const order = await Order.create({
            user: req.session.user.id,
            items: orderItems,
            totalAmount
        });

        // Clear Cart
        cart.items = [];
        await cart.save();

        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get my orders
// @route   GET /api/orders
// @access  Private
exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.session.user.id }).populate('items.product').sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all orders (Admin/Vendor)
// @route   GET /api/orders/all
// @access  Private (Admin/Vendor)
// @desc    Get all orders (Admin/Vendor)
// @route   GET /api/orders/all
// @access  Private (Admin/Vendor)
exports.getAllOrders = async (req, res) => {
    try {
        let query = {};
        // If query param 'export=true', maybe handle CSV export? 
        // For now just return JSON. Front-end can handle CSV conversion or we do it here.
        // Let's add a simple date filter if provided in query
        const { startDate, endDate } = req.query;
        if (startDate && endDate) {
            query.createdAt = { $gte: new Date(startDate), $lte: new Date(endDate) };
        }

        const orders = await Order.find(query).populate('user', 'name email').populate('items.product').sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private (Admin)
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.id);
        
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        order.status = status;
        await order.save();
        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
