const User = require('../models/User');
const Membership = require('../models/Membership');
const RequestItem = require('../models/RequestItem');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
exports.getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.session.user.id).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add membership
// @route   POST /api/users/membership
// @access  Private (User only)
exports.addMembership = async (req, res) => {
    try {
        const { duration, membershipNumber } = req.body;
        
        // Duration is 6months by default if not sent, handled by model/logic
        // Note: The prompt says "Default duration: 6 months", "User needs to select one option"
        
        const existingMembership = await Membership.findOne({ user: req.session.user.id, status: 'active' });
        if (existingMembership) {
            return res.status(400).json({ message: 'User already has an active membership' });
        }

        const membership = await Membership.create({
            user: req.session.user.id,
            membershipNumber,
            duration: duration || '6months'
        });

        res.status(201).json(membership);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get my membership
// @route   GET /api/users/membership
// @access  Private
exports.getMembership = async (req, res) => {
    try {
        const membership = await Membership.findOne({ user: req.session.user.id }).sort({ createdAt: -1 });
        res.json(membership);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Extend membership
// @route   POST /api/users/membership/extend
// @access  Private
exports.extendMembership = async (req, res) => {
    try {
        const { duration, membershipNumber } = req.body;

        const membership = await Membership.findOne({ 
            user: req.session.user.id, 
            membershipNumber,
            status: { $in: ['active', 'expired'] } 
        });

        if (!membership) {
            return res.status(404).json({ message: 'Membership not found or invalid number' });
        }

        if (membership.status === 'cancelled') {
             return res.status(400).json({ message: 'Cannot extend a cancelled membership. Please create a new one.' });
        }

        const currentExpiry = new Date(membership.expiryDate);
        // If expired, start from now? Or from expiry? Usually from now if expired long ago. 
        // Let's say if expired, extend from now. If active, extend from current expiry.
        const baseDate = currentExpiry > new Date() ? currentExpiry : new Date();
        const newExpiry = new Date(baseDate);

        switch(duration) {
            case '6months':
                newExpiry.setMonth(newExpiry.getMonth() + 6);
                break;
            case '1year':
                newExpiry.setFullYear(newExpiry.getFullYear() + 1);
                break;
            case '2years':
                newExpiry.setFullYear(newExpiry.getFullYear() + 2);
                break;
            default:
                 return res.status(400).json({ message: 'Invalid duration' });
        }

        membership.expiryDate = newExpiry;
        membership.status = 'active'; // Reactivate if expired
        // membership.duration // Update duration reference? Maybe keep original or update to last extended. 
        // detailed history isn't in requirements, so just updating expiry is enough.
        
        await membership.save();
        res.json(membership);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Cancel membership
// @route   POST /api/users/membership/cancel
// @access  Private
exports.cancelMembership = async (req, res) => {
    try {
        const { membershipNumber } = req.body;

        const membership = await Membership.findOne({ 
            user: req.session.user.id, 
            membershipNumber 
        });

        if (!membership) {
            return res.status(404).json({ message: 'Membership not found' });
        }

        membership.status = 'cancelled';
        await membership.save();
        res.json(membership);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Request an item
// @route   POST /api/users/request-item
// @access  Private
exports.requestItem = async (req, res) => {
    try {
        const { itemName, description } = req.body;
        const newItem = await RequestItem.create({
            user: req.session.user.id,
            itemName,
            description
        });
        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get requested items
// @route   GET /api/users/request-item
// @access  Private
exports.getRequestedItems = async (req, res) => {
    try {
        const items = await RequestItem.find({ user: req.session.user.id });
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
