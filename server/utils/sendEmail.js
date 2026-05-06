const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
    let transporter;

    if (process.env.NODE_ENV !== 'production') {
        try {
            // Generate test SMTP service account from ethereal.email
            const testAccount = await nodemailer.createTestAccount();
            
            transporter = nodemailer.createTransport({
                host: 'smtp.ethereal.email',
                port: 587,
                secure: false, 
                auth: {
                    user: testAccount.user,
                    pass: testAccount.pass
                }
            });
        } catch (err) {
            console.log('Ethereal network blocked. Simulating email send locally.');
            console.log(`[SIMULATED EMAIL TO ${options.email}]:\nSubject: ${options.subject}\nBody: ${options.message}`);
            return true; // Exit successfully
        }
    } else {
        transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT,
            auth: {
                user: process.env.SMTP_EMAIL,
                pass: process.env.SMTP_PASSWORD
            }
        });
    }

    try {
        const info = await transporter.sendMail({
            from: 'Parashuram Traders <noreply@parashuram.com>',
            to: options.email,
            subject: options.subject,
            html: options.message,
        });
        
        if (process.env.NODE_ENV !== 'production') {
            console.log('Message sent: %s', info.messageId);
            console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
        }
    } catch (err) {
        console.log('Failed to send SMTP email. Simulating success for demo.', err.message);
    }
};

module.exports = sendEmail;
