import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    bookingId: {
        type: String,
        required: true,
        unique: true,
        default: () => `BK${Date.now()}${Math.floor(Math.random() * 1000)}`
    },
    hotelId: {
        type: String,
        required: true
    },
    hotelName: {
        type: String,
        required: true
    },
    userDetails: {
        name: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        guests: { type: Number, required: true }
    },
    bookingDetails: {
        checkin: { type: Date, required: true },
        checkout: { type: Date, required: true },
        nights: { type: Number, required: true },
        roomType: { type: String, required: true }
    },
    charges: {
        roomCharges: { type: Number, required: true },
        serviceCharges: { type: Number, default: 0 },
        taxes: { type: Number, required: true },
        total: { type: Number, required: true }
    },
    services: [{
        type: String
    }],
    specialRequests: {
        type: String,
        default: ''
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'completed', 'failed', 'refunded'],
        default: 'pending'
    },
    paymentId: String,
    dodoCheckoutSessionId: String,
    dodoPaymentId: String,
    dodoCustomerId: String,
    refundId: String,
    refundReason: String,
    refundDate: Date
}, {
    timestamps: true
});

export default mongoose.model('Booking', bookingSchema);
