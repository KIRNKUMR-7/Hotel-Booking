// Backend API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Payment Integration Functions
async function handleBookingSubmit(e) {
    e.preventDefault();

    const modal = document.getElementById('bookingModal');
    const hotelId = modal.getAttribute('data-hotel-id');
    const hotel = hotels[hotelId];

    // Collect form data
    const bookingData = {
        hotelId: hotelId,
        hotelName: hotel.name,
        userDetails: {
            name: document.getElementById('guestName').value,
            email: document.getElementById('guestEmail').value,
            phone: document.getElementById('guestPhone').value,
            guests: parseInt(document.getElementById('guestCount').value)
        },
        bookingDetails: {
            checkin: document.getElementById('modalCheckin').value,
            checkout: document.getElementById('modalCheckout').value,
            nights: calculateNights(),
            roomType: document.querySelector('input[name="roomType"]:checked').value
        },
        charges: {
            roomCharges: parseInt(document.getElementById('roomCharges').textContent.replace(/[₹,]/g, '')),
            serviceCharges: parseInt(document.getElementById('serviceCharges').textContent.replace(/[₹,]/g, '')),
            taxes: parseInt(document.getElementById('taxes').textContent.replace(/[₹,]/g, '')),
            total: parseInt(document.getElementById('totalAmount').textContent.replace(/[₹,]/g, ''))
        },
        services: Array.from(document.querySelectorAll('.service-checkbox input:checked')).map(cb => cb.value),
        specialRequests: document.querySelector('textarea').value
    };

    try {
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Processing...</span>';
        submitBtn.disabled = true;

        // Create booking and get Dodo checkout session
        const response = await fetch(`${API_BASE_URL}/bookings/create`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookingData)
        });

        const data = await response.json();

        if (!data.success) {
            throw new Error(data.message || 'Failed to create booking');
        }

        // Store booking ID in session storage for success page
        sessionStorage.setItem('currentBookingId', data.bookingId);
        sessionStorage.setItem('currentSessionId', data.sessionId);

        // Redirect to Dodo checkout
        window.location.href = data.checkoutUrl;

    } catch (error) {
        console.error('Booking error:', error);
        alert('Failed to create booking. Please try again.');
        const submitBtn = e.target.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<span>Confirm Booking</span>';
        submitBtn.disabled = false;
    }
}

// Verify payment status (called on success/failure pages)
async function verifyPaymentStatus() {
    const urlParams = new URLSearchParams(window.location.search);
    const bookingId = urlParams.get('booking_id');

    if (!bookingId) {
        console.error('No booking ID found');
        return null;
    }

    try {
        // Use the status endpoint which works for both fake and real payments
        const response = await fetch(`${API_BASE_URL}/payments/status/${bookingId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch payment status');
        }

        const statusData = await response.json();

        if (!statusData.success) {
            return null;
        }

        // Fetch full booking details
        const bookingResponse = await fetch(`${API_BASE_URL}/bookings/${bookingId}`);
        const bookingData = await bookingResponse.json();

        if (bookingData.success) {
            return {
                success: true,
                paymentStatus: statusData.paymentStatus,
                booking: bookingData.booking
            };
        }

        return null;

    } catch (error) {
        console.error('Payment verification error:', error);
        return null;
    }
}

function showSuccessMessage(bookingId, paymentId) {
    const successHTML = `
    <div style="position: fixed; inset: 0; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: 9999;">
      <div style="background: white; padding: 40px; border-radius: 16px; text-align: center; max-width: 500px;">
        <div style="font-size: 64px; margin-bottom: 20px;">✅</div>
        <h2 style="color: #4CAF50; margin-bottom: 10px;">Payment Successful!</h2>
        <p style="margin-bottom: 20px;">Your booking has been confirmed.</p>
        <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <p><strong>Booking ID:</strong> ${bookingId}</p>
          <p><strong>Payment ID:</strong> ${paymentId}</p>
        </div>
        <p style="color: #666; font-size: 14px; margin-bottom: 20px;">
          A confirmation email with your invoice has been sent to your email address.
        </p>
        <button onclick="location.href='/'" style="background: #2196F3; color: white; border: none; padding: 12px 30px; border-radius: 8px; cursor: pointer; font-size: 16px;">
          Back to Home
        </button>
      </div>
    </div>
  `;

    document.body.insertAdjacentHTML('beforeend', successHTML);
}

// Export functions to be used in main script
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { handleBookingSubmit, verifyPaymentStatus };
}
