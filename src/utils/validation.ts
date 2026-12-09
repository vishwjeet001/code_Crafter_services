export interface ContactFormPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  serviceInterest?: string;
  subject: string;
  message: string;
}

export interface InternshipFormPayload {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  duration: string;
  track: string;
  notes?: string;
}

export interface CareersFormPayload {
  fullName: string;
  email: string;
  phone: string;
  roleFocus: string;
  portfolioUrl?: string;
  resumeFileName?: string;
  introduction: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_REGEX = /^\d{10,13}$/;

export function cleanText(value: unknown, maxLength = 2000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  const trimmed = cleanText(email, 254);
  return trimmed.length > 0 && EMAIL_REGEX.test(trimmed);
}

export function isValidPhone(phone: string): boolean {
  const digits = cleanText(phone, 32).replace(/[\s\-()+]/g, '');
  return PHONE_DIGITS_REGEX.test(digits);
}

export function isSafeHttpUrl(rawUrl: string): boolean {
  const trimmed = cleanText(rawUrl, 500);
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateContactForm(input: Partial<ContactFormPayload>): {
  valid: boolean;
  errors: ValidationErrors<ContactFormPayload>;
  sanitized: ContactFormPayload;
} {
  const sanitized: ContactFormPayload = {
    name: cleanText(input.name, 120),
    email: cleanText(input.email, 254),
    phone: cleanText(input.phone, 32),
    company: cleanText(input.company, 140),
    serviceInterest: cleanText(input.serviceInterest, 120),
    subject: cleanText(input.subject, 180),
    message: cleanText(input.message, 3000),
  };

  const errors: ValidationErrors<ContactFormPayload> = {};

  if (sanitized.name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!isValidEmail(sanitized.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (sanitized.phone && !isValidPhone(sanitized.phone)) {
    errors.phone = 'Please enter a valid 10 to 13 digit phone number.';
  }
  if (sanitized.subject.length < 3) {
    errors.subject = 'Please provide a brief subject for your enquiry.';
  }
  if (sanitized.message.length < 15) {
    errors.message = 'Please share at least 15 characters about your project or question.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function validateInternshipForm(input: Partial<InternshipFormPayload>): {
  valid: boolean;
  errors: ValidationErrors<InternshipFormPayload>;
  sanitized: InternshipFormPayload;
} {
  const sanitized: InternshipFormPayload = {
    fullName: cleanText(input.fullName, 120),
    email: cleanText(input.email, 254),
    phone: cleanText(input.phone, 32),
    college: cleanText(input.college, 180),
    duration: cleanText(input.duration, 40),
    track: cleanText(input.track, 120),
    notes: cleanText(input.notes, 1500),
  };

  const errors: ValidationErrors<InternshipFormPayload> = {};

  if (sanitized.fullName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!isValidEmail(sanitized.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isValidPhone(sanitized.phone)) {
    errors.phone = 'Please enter a valid phone number so our coordinators can reach you.';
  }
  if (sanitized.college.length < 2) {
    errors.college = 'Please enter your college, university, or institution name.';
  }
  if (!sanitized.duration) {
    errors.duration = 'Please select your preferred internship duration.';
  }
  if (!sanitized.track) {
    errors.track = 'Please select a training track or technology focus.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function validateCareersForm(input: Partial<CareersFormPayload>): {
  valid: boolean;
  errors: ValidationErrors<CareersFormPayload>;
  sanitized: CareersFormPayload;
} {
  const sanitized: CareersFormPayload = {
    fullName: cleanText(input.fullName, 120),
    email: cleanText(input.email, 254),
    phone: cleanText(input.phone, 32),
    roleFocus: cleanText(input.roleFocus, 120),
    portfolioUrl: cleanText(input.portfolioUrl, 500),
    resumeFileName: cleanText(input.resumeFileName, 200),
    introduction: cleanText(input.introduction, 2500),
  };

  const errors: ValidationErrors<CareersFormPayload> = {};

  if (sanitized.fullName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!isValidEmail(sanitized.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isValidPhone(sanitized.phone)) {
    errors.phone = 'Please enter a valid contact phone number.';
  }
  if (!sanitized.roleFocus) {
    errors.roleFocus = 'Please select your primary discipline or role area.';
  }
  if (sanitized.portfolioUrl && !isSafeHttpUrl(sanitized.portfolioUrl)) {
    errors.portfolioUrl = 'Portfolio or GitHub URL must start with https:// or http://.';
  }
  if (sanitized.introduction.length < 20) {
    errors.introduction = 'Please write a short introduction (at least 20 characters) about your skills and work.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}
