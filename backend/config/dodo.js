import { DodoPayments } from 'dodopayments';
import dotenv from 'dotenv';

dotenv.config();

// Initialize Dodo Payments client
const dodoClient = new DodoPayments({
    bearerToken: process.env.DODO_PAYMENTS_API_KEY
});

export default dodoClient;
