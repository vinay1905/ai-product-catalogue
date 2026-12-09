import dotenv from 'dotenv';
dotenv.config();
export const config = {
  port: Number(process.env.PORT || 4000),
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  fakeStoreBaseUrl: process.env.FAKE_STORE_BASE_URL || 'https://fakestoreapi.com',
  featuredProductIds: (process.env.FEATURED_PRODUCT_IDS || '').split(',').map(x=>Number(x.trim())).filter(Number.isFinite).filter(Boolean),
  emailMode: process.env.EMAIL_MODE || 'console',
  salesEmail: process.env.SALES_EMAIL || 'sales@example.com',
  smtpHost: process.env.SMTP_HOST || '',
  smtpPort: Number(process.env.SMTP_PORT || 587),
  smtpSecure: process.env.SMTP_SECURE === 'true',
  smtpUser: process.env.SMTP_USER || '',
  smtpPass: process.env.SMTP_PASS || '',
  smtpFrom: process.env.SMTP_FROM || ''
};
