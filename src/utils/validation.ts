import type { OrderFormValues } from '../types/store';

export interface OrderValidationErrors {
  fullName?: string;
  phone?: string;
  wilayaCode?: string;
  commune?: string;
}

/**
 * Normalizes Algerian mobile numbers while strictly preserving leading zero as string.
 */
export function normalizeAlgerianPhone(raw: string): string {
  // Keep digits only, convert Arabic/Eastern digits if typed
  const easternToWestern = raw.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  const digits = easternToWestern.replace(/\D/g, '');

  if (digits.startsWith('213') && digits.length >= 12) {
    return `0${digits.slice(3, 12)}`;
  }

  return digits.slice(0, 10);
}

/**
 * Formats phone for Google Sheets text preservation so leading zeros are never stripped.
 */
export function formatPhoneForSheet(phone: string): string {
  const clean = normalizeAlgerianPhone(phone);
  return clean ? `'${clean}` : '';
}

export function isValidAlgerianPhone(phone: string): boolean {
  const normalized = normalizeAlgerianPhone(phone);
  return /^0[567]\d{8}$/.test(normalized);
}

export function validateOrderForm(values: OrderFormValues): OrderValidationErrors {
  const errors: OrderValidationErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 3) {
    errors.fullName = 'يرجى إدخال الاسم الكامل (3 أحرف على الأقل)';
  }

  if (!isValidAlgerianPhone(values.phone)) {
    errors.phone = 'أدخل رقم هاتف جزائري صحيح يبدأ بـ 05 أو 06 أو 07 (10 أرقام)';
  }

  if (!values.wilayaCode) {
    errors.wilayaCode = 'يرجى اختيار الولاية';
  }

  if (!values.commune.trim() || values.commune.trim().length < 2) {
    errors.commune = 'يرجى إدخال البلدية أو العنوان بالتفصيل';
  }

  return errors;
}

export function generateOrderId(): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `YW-${y}${m}${d}-${rand}`;
}
