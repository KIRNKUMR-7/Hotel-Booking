// Test Dodo API connection
import { DodoPayments } from 'dodopayments';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔍 Testing Dodo API connection...');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log('API Key:', process.env.DODO_PAYMENTS_API_KEY ? '✅ Set' : '❌ Missing');
console.log('Product ID:', process.env.DODO_PRODUCT_ID ? '✅ Set' : '⚠️  Missing (required)');
console.log('Webhook Secret:', process.env.DODO_WEBHOOK_SECRET ? '✅ Set' : '⚠️  Missing');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

const client = new DodoPayments({
    bearerToken: process.env.DODO_PAYMENTS_API_KEY
});

// Test creating a checkout session with product_cart
async function testDodo() {
    try {
        if (!process.env.DODO_PRODUCT_ID) {
            console.log('⚠️  WARNING: DODO_PRODUCT_ID not set in .env file');
            console.log('\n📋 To fix this:');
            console.log('1. Go to https://dodopayments.com/dashboard');
            console.log('2. Create a product (e.g., "Hotel Room Booking")');
            console.log('3. Copy the product ID');
            console.log('4. Add to .env: DODO_PRODUCT_ID=your_product_id');
            console.log('\n⏭️  Skipping checkout session test...\n');
            return;
        }

        console.log('📝 Creating test checkout session...');
        const session = await client.checkoutSessions.create({
            customer_email: 'test@example.com',
            success_url: 'http://localhost:5500/booking-success.html',
            cancel_url: 'http://localhost:5500/booking-failed.html',
            metadata: {
                bookingId: 'TEST-' + Date.now(),
                test: 'true'
            },
            product_cart: [{
                product_id: process.env.DODO_PRODUCT_ID,
                quantity: 1
            }]
        });

        console.log('✅ SUCCESS! Checkout session created:');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('Session ID:', session.id);
        console.log('Checkout URL:', session.url);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
        console.log('🎉 Dodo Payments is configured correctly!');

    } catch (error) {
        console.error('❌ ERROR creating checkout session:');
        console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.error('Error Code:', error.code || 'N/A');
        console.error('Error Message:', error.message);

        if (error.code === 'INVALID_REQUEST_BODY') {
            console.error('\n💡 This usually means:');
            console.error('   - Invalid product_id in DODO_PRODUCT_ID');
            console.error('   - Product not found in your Dodo dashboard');
            console.error('   - Check your product ID at: https://dodopayments.com/dashboard');
        }

        if (error.statusCode === 401 || error.statusCode === 403) {
            console.error('\n💡 Authentication failed:');
            console.error('   - Check your DODO_PAYMENTS_API_KEY in .env');
            console.error('   - Verify the API key is correct in Dodo dashboard');
        }

        console.error('\nFull error details:', error);
        console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    }
}

testDodo();
