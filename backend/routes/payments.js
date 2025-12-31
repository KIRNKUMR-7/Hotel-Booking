import express from 'express';
import { verifyPayment, handleWebhook } from '../controllers/paymentController.js';
import { processFakePayment, confirmFakePayment, refundPayment, getPaymentStatus } from '../controllers/fakePaymentController.js';

const router = express.Router();

// Fake payment routes (for testing)
router.post('/fake/process', processFakePayment);
router.post('/fake/confirm', confirmFakePayment);
router.post('/refund', refundPayment);
router.get('/status/:bookingId', getPaymentStatus);

// Real payment routes (Dodo)
router.post('/verify', verifyPayment);
router.post('/webhook', handleWebhook);

export default router;

