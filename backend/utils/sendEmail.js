import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// HTML email template
const getEmailHTML = (otp) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: 'Arial', sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
    .container { max-width: 500px; margin: auto; background: white; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); overflow: hidden; }
    .header { background: linear-gradient(135deg, #f59e0b 0%, #ec4899 100%); color: white; padding: 30px; text-align: center; }
    .header h1 { margin: 0; font-size: 24px; }
    .header p { margin: 5px 0 0 0; opacity: 0.9; }
    .content { padding: 30px; }
    .otp-box { background: #fef3c7; border: 2px solid #fcd34d; border-radius: 8px; padding: 20px; text-align: center; margin: 20px 0; }
    .otp-code { font-size: 32px; font-weight: bold; color: #f59e0b; letter-spacing: 5px; font-family: 'Courier New', monospace; }
    .footer { background: #fffbeb; padding: 20px; text-align: center; color: #666; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🏨 Hotel Restaurant</h1>
      <p>Invoice System</p>
    </div>
    <div class="content">
      <p>Hello,</p>
      <p>Your OTP for login is:</p>
      <div class="otp-box">
        <div class="otp-code">${otp}</div>
      </div>
      <p style="color: #f59e0b; font-weight: bold;">⏰ This OTP will expire in 5 minutes</p>
      <p>If you did not request this OTP, please ignore this email.</p>
    </div>
    <div class="footer">
      <p>&copy; 2026 Hotel Restaurant Invoice System. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
`;

export const sendEmail = async (to, subject, text, otp) => {
  try {
    await transporter.sendMail({
      from: `"🏨 Hotel Restaurant" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html: otp ? getEmailHTML(otp) : null,
    });
    console.log(`✅ Email sent successfully to ${to}`);
    return true;
  } catch (error) {
    console.error(`❌ Email sending failed for ${to}:`, error.message);
    console.log(`📝 OTP for Demo: ${otp}`);
    return false;
  }
};