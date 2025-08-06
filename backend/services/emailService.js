const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

const sendPinEmail = async ({ to, pin }) => {
  const mailOptions = {
    from: `"PixelForge Nexus" <${process.env.GMAIL_USER}>`,
    to,
    subject: "Your PixelForge Nexus Login PIN",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
        <h2 style="color: #2c3e50;">Welcome to PixelForge Nexus</h2>
        <p>Dear User,</p>
        <p>You have requested to log in to your PixelForge Nexus account. Please use the following PIN to complete your login:</p>
        <div style="background: #f4f4f4; padding: 15px; text-align: center; font-size: 24px; font-weight: bold; color: #e74c3c;">
          ${pin}
        </div>
        <p>This PIN is valid for <strong>30 minutes</strong>. For your security, do not share it with anyone.</p>
        <p>If you did not request this PIN, please contact our support team immediately at <a href="mailto:support@pixelforgenexus.com" style="color: #3498db;">support@pixelforgenexus.com</a>.</p>
        <p>Thank you for choosing PixelForge Nexus!</p>
        <p style="margin-top: 20px; font-size: 12px; color: #777;">
          &copy; ${new Date().getFullYear()} PixelForge Nexus. All rights reserved.
        </p>
      </div>
    `,
    text: `Your PixelForge Nexus login PIN is ${pin}. It expires in 30 minutes.`,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent:", info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("❌ Error sending email:", error.message);
    return { success: false, error: error.message };
  }
};

module.exports = { sendPinEmail };
