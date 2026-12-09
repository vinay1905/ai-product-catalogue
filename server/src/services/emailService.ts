import nodemailer from 'nodemailer';
import { config } from '../config.js';
export interface EnquiryMessage { productId: number; productTitle: string; name: string; email: string; message: string }
export interface EmailService { sendEnquiry(enquiry: EnquiryMessage): Promise<void> }

export class ConfigurableEmailService implements EmailService {
  async sendEnquiry(e: EnquiryMessage): Promise<void> {
    const text = `Product: ${e.productTitle} (ID ${e.productId})\nName: ${e.name}\nEmail: ${e.email}\nMessage: ${e.message}`;
    if (config.emailMode !== 'smtp') {
      console.info('[LOCAL ENQUIRY - email not sent]', text);
      return;
    }
    if (!config.smtpHost || !config.smtpUser || !config.smtpPass || !config.smtpFrom) {
      throw new Error('SMTP mode is enabled but SMTP configuration is incomplete');
    }
    const transporter = nodemailer.createTransport({
      host: config.smtpHost, port: config.smtpPort, secure: config.smtpSecure,
      auth: { user: config.smtpUser, pass: config.smtpPass }
    });
    await transporter.sendMail({ from: config.smtpFrom, to: config.salesEmail, replyTo: e.email, subject: `Product enquiry: ${e.productTitle}`, text });
  }
}
