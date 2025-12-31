# Salem Hotels Backend - Setup Guide

## Backend Structure Created ✅

```
backend/
├── server.js                    # Main Express server
├── package.json                 # Dependencies
├── .env.example                 # Environment variables template
├── config/
│   ├── database.js             # MongoDB connection
│   └── razorpay.js             # Razorpay configuration
├── models/
│   └── Booking.js              # Booking schema
├── routes/
│   ├── bookings.js             # Booking routes
│   └── payments.js             # Payment routes
├── controllers/
│   ├── bookingController.js    # Booking logic
│   └── paymentController.js    # Payment verification
└── utils/
    ├── emailService.js         # Email sending
    ├── pdfGenerator.js         # Invoice PDF generation
    └── emailTemplates.js       # HTML email templates
```

## Next Steps

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Set Up Environment Variables
Create a `.env` file in the backend folder:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/salem-hotels
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
ADMIN_EMAIL=your_email@gmail.com
GMAIL_USER=your_gmail@gmail.com
GMAIL_PASS=your_gmail_app_password
FRONTEND_URL=http://localhost:5500
```

### 3. Install MongoDB
- Download from: https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

### 4. Set Up Razorpay
1. Sign up at: https://razorpay.com
2. Get API keys from Dashboard → Settings → API Keys
3. Enable UPI payment method

### 5. Set Up Gmail App Password
1. Go to Google Account → Security
2. Enable 2-Step Verification
3. Generate App Password for "Mail"
4. Use this password in `.env`

### 6. Start Backend
```bash
npm run dev
```

Backend will run on: http://localhost:5000

## Frontend Integration (Next)

Add to `index.html` before `</body>`:
```html
<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
```

The frontend integration code will be added to `script.js` to connect with the backend API.
