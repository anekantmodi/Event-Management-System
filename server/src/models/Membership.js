const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    membershipNumber: {
        type: String,
        required: true,
        unique: true
    },
    duration: {
        type: String,
        enum: ['6months', '1year', '2years'],
        default: '6months'
    },
    startDate: {
        type: Date,
        default: Date.now
    },
    expiryDate: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ['active', 'cancelled', 'expired'],
        default: 'active'
    }
}, { timestamps: true });

// Pre-save to calculate expiry if not set (though controller should handle)
membershipSchema.pre('validate', function(next) {
    if (!this.expiryDate) {
        const start = this.startDate || new Date();
        const expiry = new Date(start);
        
        switch(this.duration) {
            case '6months':
                expiry.setMonth(expiry.getMonth() + 6);
                break;
            case '1year':
                expiry.setFullYear(expiry.getFullYear() + 1);
                break;
            case '2years':
                expiry.setFullYear(expiry.getFullYear() + 2);
                break;
        }
        this.expiryDate = expiry;
    }
    next();
});

module.exports = mongoose.model('Membership', membershipSchema);
