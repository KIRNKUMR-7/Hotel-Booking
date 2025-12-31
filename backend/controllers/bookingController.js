import Booking from '../models/Booking.js';
import dodoClient from '../config/dodo.js';
import { sendBookingEmails } from '../utils/emailService.js';

// Create booking and Dodo checkout session
export const createBooking = async (req, res) => {
    try {
        const { hotelId, hotelName, userDetails, bookingDetails, charges, services, specialRequests } = req.body;

        // Create booking in database
        const booking = new Booking({
            hotelId,
            hotelName,
            userDetails,
            bookingDetails,
            charges,
            services,
            specialRequests,
            paymentStatus: 'pending'
        });

        await booking.save();       

        // Check payment mode
        const paymentMode = process.env.PAYMENT_MODE || 'Payment';

        if (paymentMode === 'Payment') {
            // Use fake payment flow
            const fakePaymentUrl = `${process.env.FRONTEND_URL}/fake-payment.html?booking_id=${booking.bookingId}`;

            res.status(201).json({
                success: true,
                bookingId: booking.bookingId,
                checkoutUrl: fakePaymentUrl,
                paymentMode: 'Payment'
            });
        } else {
            // Use real Dodo payment flow
            const checkoutSession = await dodoClient.checkoutSessions.create({
                customer_email: userDetails.email,
                success_url: `${process.env.FRONTEND_URL}/booking-success.html?booking_id=${booking.bookingId}`,
                cancel_url: `${process.env.FRONTEND_URL}/booking-failed.html?booking_id=${booking.bookingId}`,
                metadata: {
                    bookingId: booking.bookingId,
                    hotelName: hotelName,
                    userEmail: userDetails.email,
                    userName: userDetails.name,
                    phone: userDetails.phone,
                    roomType: bookingDetails.roomType,
                    checkin: bookingDetails.checkin.toString(),
                    checkout: bookingDetails.checkout.toString(),
                    nights: bookingDetails.nights.toString(),
                    totalAmount: charges.total.toString()
                },
                product_cart: [
                    {
                        product_id: process.env.DODO_PRODUCT_ID || 'default_product_id',
                        quantity: bookingDetails.nights
                    }
                ]
            });

            booking.dodoCheckoutSessionId = checkoutSession.id;
            await booking.save();

            res.status(201).json({
                success: true,
                bookingId: booking.bookingId,
                checkoutUrl: checkoutSession.url,
                sessionId: checkoutSession.id,
                paymentMode: 'real'
            });
        }

    } catch (error) {
        console.error('❌ Create booking error:');
        console.error('Error name:', error.name);
        console.error('Error message:', error.message);
        console.error('Error stack:', error.stack);
        if (error.response) {
            console.error('API Response:', error.response);
        }
        res.status(500).json({
            success: false,
            message: 'Failed to create booking',
            error: error.message,
            details: error.response?.data || error.toString()
        });
    }
};

// Get booking by ID
export const getBooking = async (req, res) => {
    try {
        const booking = await Booking.findOne({ bookingId: req.params.id });

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        res.json({
            success: true,
            booking
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch booking',
            error: error.message
        });
    }
};

// Get all bookings (admin)
export const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });

        res.json({
            success: true,
            count: bookings.length,
            bookings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch bookings',
            error: error.message
        });
    }
};
