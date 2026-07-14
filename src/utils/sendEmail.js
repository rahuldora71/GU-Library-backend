import nodemailer from "nodemailer";

/**
 * ==========================================================
 * Create Nodemailer Transporter
 * ==========================================================
 */

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/**
 * ==========================================================
 * Send Email Utility
 * ==========================================================
 * @param {Object} options
 * @param {String} options.email
 * @param {String} options.subject
 * @param {String} options.html
 * @param {String} options.text
 * ==========================================================
 */

const sendEmail = async ({ email, subject, html, text }) => {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject,
    html,
    text,
  };

  const info = await transporter.sendMail(mailOptions);

  return info;
};

export default sendEmail;