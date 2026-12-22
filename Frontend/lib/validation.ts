/**
 * Shared validation helpers for Indian WhatsApp numbers and optional emails.
 */

export interface PhoneValidationResult {
  valid: boolean;
  digits: string;
  formatted: string;
  error?: string;
}

/**
 * Extracts up to 10 national Indian mobile digits after stripping +91 / 91 / 0 prefix.
 */
export function extractIndianMobileDigits(input: string): string {
  const digitsOnly = input.replace(/\D/g, '');
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    return digitsOnly.slice(2);
  }
  if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    return digitsOnly.slice(1);
  }
  return digitsOnly;
}

/**
 * Validates that the WhatsApp number has exactly 10 valid Indian mobile digits (6-9 start).
 */
export function validateIndianWhatsApp(input: string): PhoneValidationResult {
  const digits = extractIndianMobileDigits(input || '');

  if (digits.length !== 10) {
    return {
      valid: false,
      digits,
      formatted: digits ? `+91 ${digits}` : '',
      error: '10 digit number daalein.',
    };
  }

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return {
      valid: false,
      digits,
      formatted: `+91 ${digits}`,
      error: 'Valid 10 digit Indian mobile number daalein (6–9 se shuru).',
    };
  }

  return {
    valid: true,
    digits,
    formatted: `+91 ${digits}`,
  };
}

export function isValidOptionalEmail(email?: string): boolean {
  const trimmed = (email || '').trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}
