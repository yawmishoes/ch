import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeDriveImageUrl, parseImageList } from './driveUrl';
import {
  extractCatalogFacets,
  filterAndSortProducts,
  formatOrderDate,
  getDiscountPercent,
  normalizeSheetProducts,
} from './catalog';
import {
  formatPhoneForSheet,
  isValidAlgerianPhone,
  normalizeAlgerianPhone,
  validateOrderForm,
} from './validation';
import type { CatalogFilters, Product } from '../types/store';

test('normalizeDriveImageUrl converts file/d/ID/view and open?id=ID links', () => {
  assert.equal(
    normalizeDriveImageUrl('https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view?usp=sharing'),
    'https://drive.google.com/uc?export=view&id=1AbCdEfGhIjKlMnOpQrStUvWxYz',
  );
  assert.equal(
    normalizeDriveImageUrl('https://drive.google.com/open?id=1AbCdEfGhIjKlMnOpQrStUvWxYz'),
    'https://drive.google.com/uc?export=view&id=1AbCdEfGhIjKlMnOpQrStUvWxYz',
  );
  assert.equal(
    normalizeDriveImageUrl('https://example.com/shoe.jpg'),
    'https://example.com/shoe.jpg',
  );
});

test('parseImageList deduplicates and normalizes comma-separated Drive links', () => {
  const list = parseImageList(
    'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view',
    'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view, https://drive.google.com/file/d/2XyZAbCdEfGhIjKlMnOpQrStUv/view',
  );
  assert.deepEqual(list, [
    'https://drive.google.com/uc?export=view&id=1AbCdEfGhIjKlMnOpQrStUvWxYz',
    'https://drive.google.com/uc?export=view&id=2XyZAbCdEfGhIjKlMnOpQrStUv',
  ]);
});

test('normalizeSheetProducts parses columns, enforces 36-44 sizes, filters inactive rows, and handles Drive URLs', () => {
  const rows = [
    {
      id: 'p1',
      name: 'يومي ستريت أبيض',
      price: '8500',
      old_price: '9800',
      category: 'سنيكرز يومي',
      sizes: '34, 43, 40, 41, 40, 42, 46',
      colors: 'أبيض, رمادي',
      image: 'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view?usp=sharing',
      images: 'https://drive.google.com/open?id=2XyZAbCdEfGhIjKlMnOpQrStUv',
      description: 'حذاء خفيف للاستخدام اليومي',
      badge: 'جديد',
      active: 'TRUE',
    },
    {
      id: 'p2',
      name: 'منتج مخفي',
      price: '7000',
      active: 'FALSE',
    },
  ];

  const products = normalizeSheetProducts(rows);
  assert.equal(products.length, 1);
  assert.equal(products[0].price, 8500);
  assert.equal(products[0].oldPrice, 9800);
  assert.deepEqual(products[0].sizes, [40, 41, 42, 43]);
  assert.deepEqual(products[0].colors, ['أبيض', 'رمادي']);
  assert.equal(
    products[0].image,
    'https://drive.google.com/uc?export=view&id=1AbCdEfGhIjKlMnOpQrStUvWxYz',
  );
  assert.equal(products[0].images.length, 2);
  assert.match(formatOrderDate('2026-12-17T09:05:00.000Z'), /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/);
});

test('filterAndSortProducts filters by search, category, size, color, price and sorts', () => {
  const sample: Product[] = [
    {
      id: '1',
      name: 'يومي كورت أسود',
      price: 9200,
      category: 'كلاسيك',
      sizes: [41, 42, 43],
      colors: ['أسود'],
      image: 'a.jpg',
      images: ['a.jpg'],
      description: 'جلد طبيعي',
      active: true,
    },
    {
      id: '2',
      name: 'يومي رانر رمادي',
      price: 7800,
      category: 'جري وراحة',
      sizes: [40, 42],
      colors: ['رمادي', 'أبيض'],
      image: 'b.jpg',
      images: ['b.jpg'],
      description: 'نعل مريح للمشي',
      active: true,
    },
  ];

  const baseFilters: CatalogFilters = {
    search: '',
    category: 'الكل',
    size: null,
    color: 'الكل',
    maxPrice: null,
    inStockOnly: false,
    sort: 'price-asc',
  };

  const sorted = filterAndSortProducts(sample, baseFilters);
  assert.equal(sorted[0].id, '2');
  assert.equal(sorted[1].id, '1');

  const searched = filterAndSortProducts(sample, { ...baseFilters, search: 'كورت' });
  assert.equal(searched.length, 1);
  assert.equal(searched[0].id, '1');

  const facets = extractCatalogFacets(sample);
  assert.deepEqual(facets.sizes, [40, 41, 42, 43]);
  assert.equal(getDiscountPercent(8000, 10000), 20);
});

test('Algerian phone validation and sheet leading-zero preservation', () => {
  assert.equal(normalizeAlgerianPhone('05 50 12 34 56'), '0550123456');
  assert.equal(normalizeAlgerianPhone('213661234567'), '0661234567');
  assert.equal(isValidAlgerianPhone('0770112233'), true);
  assert.equal(isValidAlgerianPhone('0110112233'), false);
  assert.equal(formatPhoneForSheet('0550123456'), "'0550123456");

  const errors = validateOrderForm({
    fullName: 'أم',
    phone: '0550123',
    wilayaCode: '',
    commune: '',
    deliveryType: 'home',
    notes: '',
  });

  assert.ok(errors.fullName);
  assert.ok(errors.phone);
  assert.ok(errors.wilayaCode);
  assert.ok(errors.commune);
});

import { ALGERIA_WILAYAS, getDeliveryFee } from '../data/wilayas';

test('Delivery fees are strictly 0 DA for Stop Desk and 500 DA for Home across all 58 wilayas', () => {
  assert.equal(ALGERIA_WILAYAS.length, 58);
  for (const w of ALGERIA_WILAYAS) {
    assert.equal(getDeliveryFee(w.code, 'stopdesk'), 0);
    assert.equal(getDeliveryFee(w.code, 'home'), 500);
  }
  assert.equal(2900 * 1 + getDeliveryFee('16', 'stopdesk'), 2900);
  assert.equal(2900 * 1 + getDeliveryFee('31', 'home'), 3400);
  assert.equal(2900 * 2 + getDeliveryFee('01', 'stopdesk'), 5800);
  assert.equal(2900 * 2 + getDeliveryFee('58', 'home'), 6300);
});
