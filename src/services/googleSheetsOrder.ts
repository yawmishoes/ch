import { SHEETS_CONFIG, isGoogleSheetsConfigured } from '../config/sheetsConfig';
import { FALLBACK_PRODUCTS } from '../data/fallbackProducts';
import type { OrderReceipt, Product, RawSheetProduct } from '../types/store';
import { normalizeSheetProducts } from '../utils/catalog';
import { formatPhoneForSheet, normalizeAlgerianPhone } from '../utils/validation';

export interface FetchProductsResult {
  products: Product[];
  source: 'sheets' | 'fallback';
  message?: string;
}

export async function fetchProductsFromGoogleSheets(): Promise<FetchProductsResult> {
  if (!isGoogleSheetsConfigured()) {
    return {
      products: FALLBACK_PRODUCTS,
      source: 'fallback',
    };
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), SHEETS_CONFIG.requestTimeoutMs);

  try {
    const separator = SHEETS_CONFIG.webAppUrl.includes('?') ? '&' : '?';
    const url = `${SHEETS_CONFIG.webAppUrl}${separator}action=products&sheet=${encodeURIComponent(
      SHEETS_CONFIG.productsSheetName,
    )}&_t=${Date.now()}`;

    const response = await fetch(url, {
      method: 'GET',
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const json = (await response.json()) as {
      status?: string;
      products?: RawSheetProduct[];
      data?: RawSheetProduct[];
    };

    const rawRows = Array.isArray(json.products)
      ? json.products
      : Array.isArray(json.data)
        ? json.data
        : Array.isArray(json)
          ? (json as unknown as RawSheetProduct[])
          : [];

    const normalized = normalizeSheetProducts(rawRows);
    if (normalized.length === 0) {
      return {
        products: FALLBACK_PRODUCTS,
        source: 'fallback',
        message: 'ورقة المنتجات فارغة حالياً — يتم عرض التشكيلة الافتراضية.',
      };
    }

    return {
      products: normalized,
      source: 'sheets',
    };
  } catch {
    return {
      products: FALLBACK_PRODUCTS,
      source: 'fallback',
      message: 'تعذر الاتصال المؤقت بجدول المنتجات — يتم عرض التشكيلة المحلية.',
    };
  } finally {
    window.clearTimeout(timer);
  }
}

export async function submitOrderToGoogleSheets(
  receipt: OrderReceipt,
): Promise<{ synced: boolean }> {
  if (!isGoogleSheetsConfigured()) {
    return { synced: false };
  }

  const cleanPhone = normalizeAlgerianPhone(receipt.phone);
  const sheetSafePhone = formatPhoneForSheet(cleanPhone);

  const itemsSummary = receipt.items
    .map(
      (item) =>
        `${item.name} (المقاس: ${item.size}، اللون: ${item.color}، الكمية: ${item.quantity})`,
    )
    .join(' | ');

  const payload = {
    action: 'createOrder',
    sheet: SHEETS_CONFIG.ordersSheetName,
    order_id: receipt.orderId,
    created_at: receipt.createdAt,
    customer_name: receipt.customerName,
    // Keep leading zero strictly preserved as text in Google Sheets
    phone: sheetSafePhone,
    phone_raw: cleanPhone,
    wilaya: receipt.wilayaLabel,
    commune: receipt.commune,
    delivery_type: receipt.deliveryType === 'home' ? 'توصيل للمنزل' : 'مكتب التوصيل (Stop Desk)',
    items_summary: itemsSummary,
    total_items: receipt.items.reduce((acc, i) => acc + i.quantity, 0),
    subtotal_da: receipt.subtotal,
    delivery_fee_da: receipt.deliveryFee,
    total_da: receipt.total,
    notes: receipt.notes || '-',
    status: 'طلب جديد',
  };

  try {
    // Use text/plain to prevent CORS preflight failures on Google Apps Script Web Apps
    const response = await fetch(SHEETS_CONFIG.webAppUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return { synced: false };
    }

    const result = (await response.json().catch(() => ({}))) as { status?: string };
    return { synced: result.status === 'success' || result.status === 'ok' || response.ok };
  } catch {
    return { synced: false };
  }
}
