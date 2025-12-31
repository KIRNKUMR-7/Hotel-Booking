import sgMail from '@sendgrid/mail';
import { generateInvoicePDF } from './pdfGenerator.js';
import { userEmailTemplate, adminEmailTemplate, hotelEmailTemplate } from './emailTemplates.js';

// Initialize SendGrid with API key
const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
const FROM_EMAIL = process.env.SENDGRID_FROM_EMAIL || process.env.GMAIL_USER;

if (SENDGRID_API_KEY) {
    sgMail.setApiKey(SENDGRID_API_KEY);
    console.log('✅ SendGrid email service initialized');
} else {
    console.warn('⚠️  SENDGRID_API_KEY not found - emails will not be sent');
}

// Send booking confirmation emails
export const sendBookingEmails = async (booking) => {
    if (!SENDGRID_API_KEY) {
        console.warn('⚠️  Email sending skipped - no SendGrid API key configured');
        return false;
    }

    try {
        // Generate PDF invoice
        const pdfBuffer = await generateInvoicePDF(booking);
        const pdfBase64 = pdfBuffer.toString('base64');

        // 1. Send email to user with PDF attachment
        await sgMail.send({
            to: booking.userDetails.email,
            from: {
                email: FROM_EMAIL,
                name: 'Salem Hotels'
            },
            subject: `Booking Confirmed - ${booking.bookingId}`,
            html: userEmailTemplate(booking),
            attachments: [
                {
                    content: pdfBase64,
                    filename: `invoice-${booking.bookingId}.pdf`,
                    type: 'application/pdf',
                    disposition: 'attachment'
                }
            ]
        });

        console.log(`✅ User email sent to ${booking.userDetails.email}`);

        // 2. Send email to admin (if configured)
        if (process.env.ADMIN_EMAIL) {
            await sgMail.send({
                to: process.env.ADMIN_EMAIL,
                from: {
                    email: FROM_EMAIL,
                    name: 'Salem Hotels System'
                },
                subject: `New Booking Received - ${booking.bookingId}`,
                html: adminEmailTemplate(booking)
            });

            console.log(`✅ Admin notification sent to ${process.env.ADMIN_EMAIL}`);
        }

        // 3. Send email to hotel (if configured)
        if (process.env.HOTEL_EMAIL) {
            await sgMail.send({
                to: process.env.HOTEL_EMAIL,
                from: {
                    email: FROM_EMAIL,
                    name: 'Salem Hotels System'
                },
                subject: `New Guest Booking - ${booking.hotelName}`,
                html: hotelEmailTemplate(booking)
            });

            console.log(`✅ Hotel notification sent to ${process.env.HOTEL_EMAIL}`);
        }

        console.log(`✅ All emails sent successfully for booking ${booking.bookingId}`);
        return true;
    } catch (error) {
        console.error('❌ Email sending failed:', error);
        if (error.response) {
            console.error('SendGrid error details:', error.response.body);
        }
        // Don't throw error - allow booking to complete even if email fails
        return false;
    }
};
