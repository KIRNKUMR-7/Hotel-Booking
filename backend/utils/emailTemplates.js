// User email template
export const userEmailTemplate = (booking) => {
    return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #2196F3, #9C27B0); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
    .booking-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
    .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
    .total { font-size: 20px; font-weight: bold; color: #2196F3; }
    .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🏨 Booking Confirmed!</h1>
      <p>Thank you for choosing Salem Hotels</p>
    </div>
    <div class="content">
      <h2>Hello ${booking.userDetails.name},</h2>
      <p>Your booking has been confirmed! Here are your booking details:</p>
      
      <div class="booking-details">
        <h3>Booking Information</h3>
        <div class="detail-row">
          <span>Booking ID:</span>
          <strong>${booking.bookingId}</strong>
        </div>
        <div class="detail-row">
          <span>Hotel:</span>
          <strong>${booking.hotelName}</strong>
        </div>
        <div class="detail-row">
          <span>Check-in:</span>
          <strong>${new Date(booking.bookingDetails.checkin).toLocaleDateString()}</strong>
        </div>
        <div class="detail-row">
          <span>Check-out:</span>
          <strong>${new Date(booking.bookingDetails.checkout).toLocaleDateString()}</strong>
        </div>
        <div class="detail-row">
          <span>Nights:</span>
          <strong>${booking.bookingDetails.nights}</strong>
        </div>
        <div class="detail-row">
          <span>Room Type:</span>
          <strong>${booking.bookingDetails.roomType.toUpperCase()}</strong>
        </div>
        <div class="detail-row">
          <span>Guests:</span>
          <strong>${booking.userDetails.guests}</strong>
        </div>
      </div>

      <div class="booking-details">
        <h3>Payment Summary</h3>
        <div class="detail-row">
          <span>Room Charges:</span>
          <span>₹${booking.charges.roomCharges.toLocaleString('en-IN')}</span>
        </div>
        <div class="detail-row">
          <span>Additional Services:</span>
          <span>₹${booking.charges.serviceCharges.toLocaleString('en-IN')}</span>
        </div>
        <div class="detail-row">
          <span>Taxes (12%):</span>
          <span>₹${booking.charges.taxes.toLocaleString('en-IN')}</span>
        </div>
        <div class="detail-row total">
          <span>Total Paid:</span>
          <span>₹${booking.charges.total.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <p><strong>Payment ID:</strong> ${booking.razorpayPaymentId}</p>
      <p>Please find your invoice attached to this email.</p>
      <p>We look forward to welcoming you!</p>
    </div>
    <div class="footer">
      <p>Salem Hotels | Premium Hotel Booking in Tamil Nadu</p>
      <p>For any queries, contact us at info@salemhotels.com</p>
    </div>
  </div>
</body>
</html>
  `;
};

// Admin email template
export const adminEmailTemplate = (booking) => {
    return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #1976D2; color: white; padding: 20px; text-align: center; }
    .content { background: #f5f5f5; padding: 20px; }
    .info-box { background: white; padding: 15px; margin: 10px 0; border-left: 4px solid #2196F3; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>📋 New Booking Received</h2>
    </div>
    <div class="content">
      <div class="info-box">
        <h3>Booking Details</h3>
        <p><strong>Booking ID:</strong> ${booking.bookingId}</p>
        <p><strong>Hotel:</strong> ${booking.hotelName}</p>
        <p><strong>Check-in:</strong> ${new Date(booking.bookingDetails.checkin).toLocaleDateString()}</p>
        <p><strong>Check-out:</strong> ${new Date(booking.bookingDetails.checkout).toLocaleDateString()}</p>
        <p><strong>Room Type:</strong> ${booking.bookingDetails.roomType}</p>
      </div>

      <div class="info-box">
        <h3>Guest Information</h3>
        <p><strong>Name:</strong> ${booking.userDetails.name}</p>
        <p><strong>Email:</strong> ${booking.userDetails.email}</p>
        <p><strong>Phone:</strong> ${booking.userDetails.phone}</p>
        <p><strong>Guests:</strong> ${booking.userDetails.guests}</p>
      </div>

      <div class="info-box">
        <h3>Payment Information</h3>
        <p><strong>Total Amount:</strong> ₹${booking.charges.total.toLocaleString('en-IN')}</p>
        <p><strong>Payment Status:</strong> ${booking.paymentStatus.toUpperCase()}</p>
        <p><strong>Payment ID:</strong> ${booking.razorpayPaymentId}</p>
      </div>
    </div>
  </div>
</body>
</html>
  `;
};

// Hotel email template
export const hotelEmailTemplate = (booking) => {
    return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #4CAF50; color: white; padding: 20px; text-align: center; }
    .content { background: #f5f5f5; padding: 20px; }
    .guest-box { background: white; padding: 15px; margin: 10px 0; border-radius: 5px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>🏨 New Guest Booking</h2>
      <p>${booking.hotelName}</p>
    </div>
    <div class="content">
      <h3>Guest Arrival Information</h3>
      
      <div class="guest-box">
        <p><strong>Guest Name:</strong> ${booking.userDetails.name}</p>
        <p><strong>Contact:</strong> ${booking.userDetails.phone}</p>
        <p><strong>Email:</strong> ${booking.userDetails.email}</p>
        <p><strong>Number of Guests:</strong> ${booking.userDetails.guests}</p>
      </div>

      <div class="guest-box">
        <p><strong>Check-in Date:</strong> ${new Date(booking.bookingDetails.checkin).toLocaleDateString()}</p>
        <p><strong>Check-out Date:</strong> ${new Date(booking.bookingDetails.checkout).toLocaleDateString()}</p>
        <p><strong>Nights:</strong> ${booking.bookingDetails.nights}</p>
        <p><strong>Room Type:</strong> ${booking.bookingDetails.roomType.toUpperCase()}</p>
      </div>

      ${booking.services && booking.services.length > 0 ? `
      <div class="guest-box">
        <p><strong>Additional Services:</strong></p>
        <ul>
          ${booking.services.map(service => `<li>${service}</li>`).join('')}
        </ul>
      </div>
      ` : ''}

      ${booking.specialRequests ? `
      <div class="guest-box">
        <p><strong>Special Requests:</strong></p>
        <p>${booking.specialRequests}</p>
      </div>
      ` : ''}

      <p><strong>Booking ID:</strong> ${booking.bookingId}</p>
      <p>Please ensure the room is prepared for the guest's arrival.</p>
    </div>
  </div>
</body>
</html>
  `;
};
