import transporter from "../config/mailer.config.js";
import "dotenv/config";

const sendEmail = async (to, subject, html = null, text = null) => {
  const info = await transporter.sendMail({
    from: '"Saraha App" <youssef.dev@gmail.com>',
    to,
    subject,
    text,
    html,
  });
  console.log("Message sent:", info);
};

export default sendEmail;
