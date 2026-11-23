export {
  EmailConfigError,
  EmailDeliveryError,
  getCareersRecipient,
  getEnquiryRecipient,
  isSmtpConfigured,
  sanitizeFilename,
  sendCareerApplicationEmail,
  sendEnquiryEmail,
  verifySmtpConnection,
} from './mailerCore.mjs';

export interface EnquiryEmailInput {
  id: string;
  createdAt: string;
  kind: 'general' | 'quote' | 'product';
  fullName: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
  productSlug: string;
  productName: string;
  message: string;
  pageUrl: string;
}

export interface CareerAttachmentInput {
  filename: string;
  content: Buffer;
  contentType: string;
}

export interface CareerEmailInput {
  id: string;
  createdAt: string;
  fullName: string;
  email: string;
  phone: string;
  position: string;
  experience: number;
  skills: string;
  message: string;
  attachments: CareerAttachmentInput[];
}
