import express from 'express';
import { createBooking, getBooking, getAllBookings } from '../controllers/bookingController.js';

const router = express.Router();

// Create new booking
router.post('/create', createBooking);

// Get booking by ID
router.get('/:id', getBooking);

// Get all bookings (admin)
router.get('/', getAllBookings);

export default router;
