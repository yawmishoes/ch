/**
 * إعدادات الربط مع Google Sheets (Google Apps Script Web App)
 * ضع رابط الـ Web App هنا بعد نشر كود Code.gs، أو عرّفه عبر متغير البيئة VITE_GOOGLE_SHEETS_WEBAPP_URL
 */
export const SHEETS_CONFIG = {
  // مثال: 'https://script.google.com/macros/s/AKfycb.../exec'
  webAppUrl: (import.meta.env.VITE_GOOGLE_SHEETS_WEBAPP_URL as string | undefined)?.trim() ?? '',
  ordersSheetName: 'Orders',
  productsSheetName: 'Products',
  requestTimeoutMs: 12000,
} as const;

export function isGoogleSheetsConfigured(): boolean {
  return Boolean(
    SHEETS_CONFIG.webAppUrl &&
      SHEETS_CONFIG.webAppUrl.startsWith('https://script.google.com/'),
  );
}
