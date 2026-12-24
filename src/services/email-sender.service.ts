import nodemailer from "nodemailer";
import env from "../config/env.config.js";
import { EmailSenderDTO } from "../dto/email-sender.dto.js";

const transporter = nodemailer.createTransport({
  host: env.smtpHost,
  port: env.smtpPort,
  secure: false,
  auth: {
    user: env.smtpUser,
    pass: env.smtpPass,
  },
});

export const sendMailService = async (data: EmailSenderDTO) => {
  const { to, subject, content } = data;

  return transporter.sendMail({
    from: env.smtpUser,
    to,
    subject,
    text: content,
  });
};
