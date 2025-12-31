import Booking from '../models/Booking.js';
import { Webhook } from 'standardwebhooks';
import { sendBookingEmails } from '../utils/emailService.js';

// Verify payment status (called from frontend after redirect)
export const verifyPayment = async (req, res) => {
    try {
        const { sessionId, bookingId } = req.body;

        // Find booking
        const booking = await Booking.findOne({ bookingId });

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        // Verify session ID matches
        if (booking.dodoCheckoutSessionId !== sessionId) {
            return res.status(400).json({
                success: false,
                message: 'Invalid session ID'
            });
        }

        // Return current payment status
        res.json({
            success: true,
            paymentStatus: booking.paymentStatus,
            booking
        });

    } catch (error) {
        console.error('Payment verification error:', error);
        res.status(500).json({
            success: false,
            message: 'Payment verification failed',
            error: error.message
        });
    }
};

// Handle Dodo Payments webhook
export const handleWebhook = async (req, res) => {
    try {
        const webhookSecret = process.env.DODO_WEBHOOK_SECRET;

        if (!webhookSecret) {
            console.error('DODO_WEBHOOK_SECRET not configured');
            return res.status(500).json({ success: false, message: 'Webhook not configured' });
        }

        // Get webhook headers
        const webhookHeaders = {
            'webhook-id': req.headers['webhook-id'] || '',
            'webhook-signature': req.headers['webhook-signature'] || '',
            'webhook-timestamp': req.headers['webhook-timestamp'] || ''
        };

        // Get raw body
        const rawBody = JSON.stringify(req.body);

        // Verify webhook signature
        const webhook = new Webhook(webhookSecret);
        await webhook.verify(rawBody, webhookHeaders);

        // Parse payload
        const payload = req.body;
        const eventType = payload.event_type;

        console.log('Webhook received:', eventType);

        // Handle different event types
        switch (eventType) {
            case 'payment.succeeded':
            case 'checkout.session.completed':
                await handlePaymentSuccess(payload);
                break;

            case 'payment.failed':
            case 'checkout.session.expired':
                await handlePaymentFailure(payload);
                break;

            default:
                console.log('Unhandled webhook event:', eventType);
        }

        res.json({ success: true, received: true });

    } catch (error) {
        console.error('Webhook error:', error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

// Handle successful payment
async function handlePaymentSuccess(payload) {
    try {
        const metadata = payload.data?.metadata || {};
        const bookingId = metadata.bookingId;
        const paymentId = payload.data?.payment_id || payload.data?.id;

        if (!bookingId) {
            console.error('No bookingId in webhook metadata');
            return;
        }

        const booking = await Booking.findOne({ bookingId });

        if (!booking) {
            console.error('Booking not found:', bookingId);
            return;
        }

        // Update booking status
        if (booking.paymentStatus !== 'completed') {
            booking.paymentStatus = 'completed';
            booking.dodoPaymentId = paymentId;
            booking.paymentId = paymentId;

            if (payload.data?.customer_id) {
                booking.dodoCustomerId = payload.data.customer_id;
            }

            await booking.save();

            // Send confirmation emails
            try {
                await sendBookingEmails(booking);
                console.log('Booking emails sent for:', bookingId);
            } catch (emailError) {
                console.error('Email sending failed:', emailError);
            }
        }

    } catch (error) {
        console.error('Error handling payment success:', error);
    }
}

// Handle failed payment
async function handlePaymentFailure(payload) {
    try {
        const metadata = payload.data?.metadata || {};
        const bookingId = metadata.bookingId;

        if (!bookingId) {
            console.error('No bookingId in webhook metadata');
            return;
        }

        const booking = await Booking.findOne({ bookingId });

        if (booking && booking.paymentStatus !== 'failed') {
            booking.paymentStatus = 'failed';
            await booking.save();
            console.log('Booking marked as failed:', bookingId);
        }

    } catch (error) {
        console.error('Error handling payment failure:', error);
    }
}
