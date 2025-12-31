import PDFDocument from 'pdfkit';

export const generateInvoicePDF = (booking) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({ margin: 50 });
            const chunks = [];

            doc.on('data', chunk => chunks.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(chunks)));
            doc.on('error', reject);

            // Header
            doc.fontSize(24).font('Helvetica-Bold').text('SALEM HOTELS', { align: 'center' });
            doc.fontSize(10).font('Helvetica').text('Premium Hotel Booking in Tamil Nadu', { align: 'center' });
            doc.moveDown();

            // Invoice Title
            doc.fontSize(18).font('Helvetica-Bold').text('BOOKING INVOICE', { align: 'center' });
            doc.moveDown();

            // Booking Details
            doc.fontSize(12).font('Helvetica-Bold').text(`Booking ID: ${booking.bookingId}`);
            doc.fontSize(10).font('Helvetica').text(`Date: ${new Date(booking.createdAt).toLocaleDateString()}`);
            doc.text(`Payment Status: ${booking.paymentStatus.toUpperCase()}`);
            doc.moveDown();

            // Guest Details
            doc.fontSize(12).font('Helvetica-Bold').text('Guest Details:');
            doc.fontSize(10).font('Helvetica');
            doc.text(`Name: ${booking.userDetails.name}`);
            doc.text(`Email: ${booking.userDetails.email}`);
            doc.text(`Phone: ${booking.userDetails.phone}`);
            doc.text(`Guests: ${booking.userDetails.guests}`);
            doc.moveDown();

            // Hotel Details
            doc.fontSize(12).font('Helvetica-Bold').text('Hotel Details:');
            doc.fontSize(10).font('Helvetica');
            doc.text(`Hotel: ${booking.hotelName}`);
            doc.text(`Check-in: ${new Date(booking.bookingDetails.checkin).toLocaleDateString()}`);
            doc.text(`Check-out: ${new Date(booking.bookingDetails.checkout).toLocaleDateString()}`);
            doc.text(`Nights: ${booking.bookingDetails.nights}`);
            doc.text(`Room Type: ${booking.bookingDetails.roomType.toUpperCase()}`);
            doc.moveDown();

            // Services
            if (booking.services && booking.services.length > 0) {
                doc.fontSize(12).font('Helvetica-Bold').text('Additional Services:');
                doc.fontSize(10).font('Helvetica');
                booking.services.forEach(service => {
                    doc.text(`• ${service}`);
                });
                doc.moveDown();
            }

            // Charges
            doc.fontSize(12).font('Helvetica-Bold').text('Charges Breakdown:');
            doc.fontSize(10).font('Helvetica');

            const tableTop = doc.y;
            doc.text('Room Charges:', 50, tableTop);
            doc.text(`₹${booking.charges.roomCharges.toLocaleString('en-IN')}`, 400, tableTop, { align: 'right' });

            doc.text('Additional Services:', 50, tableTop + 20);
            doc.text(`₹${booking.charges.serviceCharges.toLocaleString('en-IN')}`, 400, tableTop + 20, { align: 'right' });

            doc.text('Taxes (12%):', 50, tableTop + 40);
            doc.text(`₹${booking.charges.taxes.toLocaleString('en-IN')}`, 400, tableTop + 40, { align: 'right' });

            doc.moveTo(50, tableTop + 60).lineTo(550, tableTop + 60).stroke();

            doc.fontSize(12).font('Helvetica-Bold');
            doc.text('Total Amount:', 50, tableTop + 70);
            doc.text(`₹${booking.charges.total.toLocaleString('en-IN')}`, 400, tableTop + 70, { align: 'right' });

            doc.moveDown(4);

            // Footer
            doc.fontSize(8).font('Helvetica').text(
                'Thank you for choosing Salem Hotels! For any queries, contact us at info@salemhotels.com',
                { align: 'center' }
            );

            doc.end();
        } catch (error) {
            reject(error);
        }
    });
};
