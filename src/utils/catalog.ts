import type { CatalogFilters, Product, RawSheetProduct } from '../types/store';
import { normalizeDriveImageUrl, parseImageList } from './driveUrl';

export function formatDinar(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `${safe.toLocaleString('en-US')} د.ج`;
}

export function formatDinarCompact(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `${safe.toLocaleString('en-US')} DA`;
}

export function formatOrderDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  const year = parsed.getFullYear();
  const month = String(parsed.getMonth() + 1).padStart(2, '0');
  const day = String(parsed.getDate()).padStart(2, '0');
  const hours = String(parsed.getHours()).padStart(2, '0');
  const minutes = String(parsed.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

function parseNumber(val: unknown): number | undefined {
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  if (typeof val === 'string') {
    const cleaned = val.replace(/[^\d.]/g, '');
    if (!cleaned) return undefined;
    const parsed = Number(cleaned);
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  return undefined;
}

function parseActive(val: unknown): boolean {
  if (typeof val === 'boolean') return val;
  if (typeof val === 'number') return val !== 0;
  if (typeof val === 'string') {
    const lower = val.trim().toLowerCase();
    if (!lower) return true;
    return !['false', '0', 'no', 'inactive', 'لا', 'غير متوفر', 'مخفي'].includes(lower);
  }
  return true;
}

function parseSizes(val: string | number[] | undefined): number[] {
  const rawNums = Array.isArray(val)
    ? val.map((item) => Number(item))
    : typeof val === 'string' && val.trim()
      ? val.split(/[,،|/\s]+/).map((token) => Number(token.trim()))
      : [];

  const validSet = new Set<number>();
  for (const num of rawNums) {
    if (Number.isInteger(num) && num >= 36 && num <= 44) {
      validSet.add(num);
    }
  }
  return Array.from(validSet).sort((a, b) => a - b);
}

function parseColors(val: string | string[] | undefined): string[] {
  if (Array.isArray(val)) {
    return val.map((c) => String(c).trim()).filter(Boolean);
  }
  if (typeof val === 'string' && val.trim()) {
    return val
      .split(/[,،|/]+/)
      .map((c) => c.trim())
      .filter(Boolean);
  }
  return ['أسود'];
}

export function normalizeSheetProduct(raw: RawSheetProduct, index: number): Product | null {
  const name = (raw.name ?? '').toString().trim();
  const price = parseNumber(raw.price);
  if (!name || price === undefined || price <= 0) {
    return null;
  }

  const active = parseActive(raw.active);
  if (!active) {
    return null;
  }

  const oldPrice = parseNumber(raw.old_price);
  const normalizedOldPrice = oldPrice && oldPrice > price ? oldPrice : undefined;
  const images = parseImageList(raw.image, raw.images);
  const mainImage = normalizeDriveImageUrl(raw.image) || images[0] || '';

  return {
    id: (raw.id ?? `sheet-${index + 1}`).toString().trim(),
    name,
    price,
    oldPrice: normalizedOldPrice,
    category: (raw.category ?? 'أحذية يومية').toString().trim() || 'أحذية يومية',
    sizes: parseSizes(raw.sizes),
    colors: parseColors(raw.colors),
    image: mainImage,
    images: images.length > 0 ? images : mainImage ? [mainImage] : [],
    description: (raw.description ?? '').toString().trim(),
    badge: (raw.badge ?? '').toString().trim() || undefined,
    fitNote: (raw.fit_note ?? '').toString().trim() || undefined,
    active: true,
  };
}

export function normalizeSheetProducts(rows: RawSheetProduct[]): Product[] {
  const products: Product[] = [];
  for (let i = 0; i < rows.length; i += 1) {
    const product = normalizeSheetProduct(rows[i], i);
    if (product) products.push(product);
  }
  return products;
}

export function filterAndSortProducts(products: Product[], filters: CatalogFilters): Product[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (filters.category !== 'الكل' && product.category !== filters.category) {
      return false;
    }

    if (filters.inStockOnly && product.sizes.length === 0) {
      return false;
    }

    if (filters.size !== null && !product.sizes.includes(filters.size)) {
      return false;
    }

    if (filters.color !== 'الكل' && !product.colors.includes(filters.color)) {
      return false;
    }

    if (filters.maxPrice !== null && product.price > filters.maxPrice) {
      return false;
    }

    if (query) {
      const haystack = [
        product.name,
        product.category,
        product.description,
        product.badge ?? '',
        product.colors.join(' '),
        product.sizes.join(' '),
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(query)) {
        return false;
      }
    }

    return true;
  });

  if (filters.sort === 'price-asc') {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (filters.sort === 'price-desc') {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  return filtered;
}

export function extractCatalogFacets(products: Product[]) {
  const categorySet = new Set<string>();
  const sizeSet = new Set<number>();
  const colorSet = new Set<string>();
  let maxPrice = 0;

  for (const product of products) {
    if (product.category) categorySet.add(product.category);
    for (const s of product.sizes) sizeSet.add(s);
    for (const c of product.colors) colorSet.add(c);
    if (product.price > maxPrice) maxPrice = product.price;
  }

  return {
    categories: ['الكل', ...Array.from(categorySet)],
    sizes: Array.from(sizeSet).sort((a, b) => a - b),
    colors: ['الكل', ...Array.from(colorSet)],
    maxPrice,
  };
}

export function getDiscountPercent(price: number, oldPrice?: number): number | null {
  if (!oldPrice || oldPrice <= price || oldPrice <= 0) return null;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}
