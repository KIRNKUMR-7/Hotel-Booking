import Booking from '../models/Booking.js';
import { sendBookingEmails } from '../utils/emailService.js';

// Process fake payment (simulate payment gateway)
export const processFakePayment = async (req, res) => {
    try {
        const { bookingId } = req.body;

        const booking = await Booking.findOne({ bookingId });

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        // Simulate payment processing delay
        const delay = parseInt(process.env.FAKE_PAYMENT_DELAY) || 2000;

        res.json({
            success: true,
            message: 'Payment processing...',
            bookingId: booking.bookingId,
            amount: booking.charges.total,
            delay: delay
        });

    } catch (error) {
        console.error('Fake payment processing error:', error);
        res.status(500).json({
            success: false,
            message: 'Payment processing failed',
            error: error.message
        });
    }
};

// Confirm fake payment (mark as successful)
export const confirmFakePayment = async (req, res) => {
    try {
        const { bookingId, status = 'success' } = req.body;

        const booking = await Booking.findOne({ bookingId });

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        if (status === 'success') {
            // Update booking status
            booking.paymentStatus = 'completed';
            booking.paymentId = 'FAKE_PAY_' + Date.now();
            await booking.save();

            // Send confirmation emails
            try {
                await sendBookingEmails(booking);
                console.log('✅ Booking emails sent for:', bookingId);
            } catch (emailError) {
                console.error('❌ Email sending failed:', emailError);
            }

            res.json({
                success: true,
                message: 'Payment confirmed successfully',
                booking: booking,
                paymentId: booking.paymentId
            });
        } else {
            // Payment cancelled (no failure option, just cancelled)
            booking.paymentStatus = 'cancelled';
            await booking.save();

            res.json({
                success: false,
                message: 'Payment cancelled by user',
                booking: booking
            });
        }

    } catch (error) {
        console.error('Fake payment confirmation error:', error);
        res.status(500).json({
            success: false,
            message: 'Payment confirmation failed',
            error: error.message
        });
    }
};

// Refund payment
export const refundPayment = async (req, res) => {
    try {
        const { bookingId, reason } = req.body;

        const booking = await Booking.findOne({ bookingId });

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        if (booking.paymentStatus !== 'completed') {
            return res.status(400).json({
                success: false,
                message: 'Cannot refund - payment not completed'
            });
        }

        // Update booking status
        booking.paymentStatus = 'refunded';
        booking.refundReason = reason || 'Customer requested refund';
        booking.refundDate = new Date();
        booking.refundId = 'REFUND_' + Date.now();
        await booking.save();

        console.log('✅ Refund processed for booking:', bookingId);

        res.json({
            success: true,
            message: 'Refund processed successfully',
            booking: booking,
            refundId: booking.refundId,
            refundAmount: booking.charges.total
        });

    } catch (error) {
        console.error('Refund processing error:', error);
        res.status(500).json({
            success: false,
            message: 'Refund processing failed',
            error: error.message
        });
    }
};

// Get payment status
export const getPaymentStatus = async (req, res) => {
    try {
        const { bookingId } = req.params;

        const booking = await Booking.findOne({ bookingId });

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        res.json({
            success: true,
            bookingId: booking.bookingId,
            paymentStatus: booking.paymentStatus,
            paymentId: booking.paymentId,
            refundId: booking.refundId,
            refundReason: booking.refundReason
        });

    } catch (error) {
        console.error('Get payment status error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get payment status',
            error: error.message
        });
    }
};
