import { RefreshCw, Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { CatalogFilters, Product, SortOption } from '../types/store';
import { extractCatalogFacets, filterAndSortProducts, formatDinarCompact } from '../utils/catalog';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  products: Product[];
  loading: boolean;
  filters: CatalogFilters;
  onFiltersChange: (next: CatalogFilters) => void;
  onResetFilters: () => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, size: number, color: string) => void;
  onQuickOrder: (product: Product, size: number, color: string) => void;
  onRefreshProducts: () => void;
}

const STANDARD_SIZES = [36, 37, 38, 39, 40, 41, 42, 43, 44];

export function CatalogSection({
  products,
  loading,
  filters,
  onFiltersChange,
  onResetFilters,
  onSelectProduct,
  onQuickAdd,
  onQuickOrder,
  onRefreshProducts,
}: CatalogSectionProps) {
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const facets = useMemo(() => extractCatalogFacets(products), [products]);
  const filteredProducts = useMemo(
    () => filterAndSortProducts(products, filters),
    [products, filters],
  );

  const availableSizes = useMemo(() => {
    const merged = new Set<number>(STANDARD_SIZES);
    for (const s of facets.sizes) {
      if (s >= 36 && s <= 44) merged.add(s);
    }
    return Array.from(merged).sort((a, b) => a - b);
  }, [facets.sizes]);

  const instantSuggestions = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    if (!q || !searchFocused) return [];
    return filteredProducts.slice(0, 4);
  }, [filters.search, searchFocused, filteredProducts]);

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.category !== 'الكل' ||
    filters.size !== null ||
    filters.color !== 'الكل' ||
    filters.maxPrice !== null ||
    filters.inStockOnly ||
    filters.sort !== 'default';

  const priceCeiling = Math.max(facets.maxPrice, 5000);

  return (
    <section id="catalog" className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* عنوان القسم والعداد */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#111113]/10 pb-6">
          <div>
            <p className="text-xs font-semibold text-[#52525B]">كتالوج يومي شوز</p>
            <h2 className="mt-1 text-2xl font-bold leading-snug text-[#111113] sm:text-3xl">
              تشكيلة الأحذية المتوفرة
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span
              data-testid="results-count"
              className="text-sm font-semibold tabular-nums text-[#3F3F46]"
            >
              {filteredProducts.length === 1 && products.length === 1
                ? 'موديل واحد متوفر حالياً'
                : `عرض ${filteredProducts.length} من أصل ${products.length} موديلات`}
            </span>

            <button
              type="button"
              onClick={onRefreshProducts}
              disabled={loading}
              aria-label="تحديث قائمة المنتجات"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/75 bg-white/75 px-3 py-1.5 text-xs font-bold text-[#111113] backdrop-blur-md transition-colors hover:border-[#111113] hover:bg-white disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>تحديث</span>
            </button>
          </div>
        </div>

        {/* Search, Category Bar & Controls */}
        <div className="mt-6 space-y-4">
          <div className="grid gap-3 lg:grid-cols-12">
            {/* Instant Search Input */}
            <div className="relative lg:col-span-6">
              <label htmlFor="catalog-search" className="sr-only">
                ابحث عن حذاء، فئة، لون أو مقاس
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#71717A]"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={filters.search}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => window.setTimeout(() => setSearchFocused(false), 160)}
                onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
                placeholder="ابحث باسم الحذاء، الفئة، اللون أو المقاس (مثال: 38، كلاسيك)..."
                className="h-11 w-full rounded-xl border border-white/75 bg-white/70 pr-10 pl-20 text-sm text-[#111113] backdrop-blur-md placeholder:text-[#52525B] focus:border-[#111113] focus:bg-white/90 focus:outline-none"
              />
              {filters.search && (
                <button
                  type="button"
                  onClick={() => onFiltersChange({ ...filters, search: '' })}
                  aria-label="مسح البحث"
                  className="absolute top-1/2 left-2 inline-flex -translate-y-1/2 items-center gap-1 rounded-md bg-[#F2F2F4] px-2.5 py-1 text-xs font-bold text-[#111113] hover:bg-[#E4E4E7]"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  <span>مسح</span>
                </button>
              )}

              {/* Instant Suggestions Dropdown */}
              {instantSuggestions.length > 0 && (
                <div className="absolute right-0 left-0 top-full z-20 mt-1.5 overflow-hidden rounded-xl border border-[#111113]/12 bg-white shadow-lg">
                  {instantSuggestions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onMouseDown={() => onSelectProduct(item)}
                      className="flex w-full items-center justify-between gap-3 border-b border-[#111113]/6 px-4 py-2.5 text-start text-sm transition-colors last:border-b-0 hover:bg-[#F2F2F4]"
                    >
                      <span className="font-bold text-[#111113]">
                        {item.name}{' '}
                        <span className="text-xs font-normal text-[#52525B]">· {item.category}</span>
                      </span>
                      <span
                        dir="ltr"
                        className="inline-block font-latin text-xs font-bold tabular-nums text-[#D9381E]"
                      >
                        {formatDinarCompact(item.price)}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sort & Filter Toggle */}
            <div className="flex flex-wrap items-center gap-2 lg:col-span-6 lg:justify-end">
              <label htmlFor="catalog-sort" className="sr-only">
                ترتيب النتائج
              </label>
              <select
                id="catalog-sort"
                value={filters.sort}
                onChange={(e) =>
                  onFiltersChange({ ...filters, sort: e.target.value as SortOption })
                }
                className="h-11 min-w-[190px] flex-1 rounded-xl border border-white/75 bg-white/75 px-3 text-sm font-semibold text-[#111113] backdrop-blur-md focus:border-[#111113] focus:outline-none sm:flex-none"
              >
                <option value="default">الترتيب: الأحدث</option>
                <option value="price-asc">السعر: من الأقل إلى الأعلى</option>
                <option value="price-desc">السعر: من الأعلى إلى الأقل</option>
              </select>

              <button
                type="button"
                aria-expanded={showAdvancedFilters}
                onClick={() => setShowAdvancedFilters((prev) => !prev)}
                className={`inline-flex h-11 items-center gap-2 rounded-xl border px-4 text-sm font-bold whitespace-nowrap backdrop-blur-md transition-colors ${
                  showAdvancedFilters
                    ? 'border-[#111113] bg-[#111113] text-white'
                    : 'border-white/75 bg-white/75 text-[#111113] hover:border-[#111113] hover:bg-white'
                }`}
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>فلاتر دقيقة</span>
              </button>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex h-11 items-center gap-1 rounded-lg border border-[#D9381E]/30 bg-white px-3.5 text-xs font-bold text-[#D9381E] whitespace-nowrap transition-colors hover:bg-[#D9381E] hover:text-white"
                >
                  <span>إعادة ضبط</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick Category Tabs */}
          <div
            role="tablist"
            aria-label="تصنيفات الأحذية"
            className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-white/65 bg-white/45 p-1 backdrop-blur-md"
          >
            {facets.categories.map((category) => {
              const active = filters.category === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onFiltersChange({ ...filters, category })}
                  className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-white text-[#111113] shadow-xs'
                      : 'text-[#3F3F46] hover:text-[#111113]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Expanded Smart Filters (Size, Color, Price Range, Availability) */}
          {showAdvancedFilters && (
            <div className="glass-surface grid gap-5 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Size Filter */}
              <div>
                <p className="text-xs font-bold text-[#111113]">المقاس (EU)</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => onFiltersChange({ ...filters, size: null })}
                    className={`min-h-[34px] rounded-md border px-2.5 text-xs font-bold transition-colors ${
                      filters.size === null
                        ? 'border-[#111113] bg-[#111113] text-white'
                        : 'border-[#111113]/15 text-[#111113] hover:border-[#111113]'
                    }`}
                  >
                    الكل
                  </button>
                  {availableSizes.map((size) => {
                    const active = filters.size === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() =>
                          onFiltersChange({ ...filters, size: active ? null : size })
                        }
                        className={`min-h-[34px] rounded-md border px-2.5 font-latin text-xs font-bold tabular-nums transition-colors ${
                          active
                            ? 'border-[#111113] bg-[#111113] text-white'
                            : 'border-[#111113]/15 text-[#111113] hover:border-[#111113]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color Filter */}
              <div>
                <label htmlFor="filter-color" className="block text-xs font-bold text-[#111113]">
                  اللون
                </label>
                <select
                  id="filter-color"
                  value={filters.color}
                  onChange={(e) => onFiltersChange({ ...filters, color: e.target.value })}
                  className="mt-2 h-10 w-full rounded-lg border border-[#111113]/15 bg-[#FAFAFA] px-3 text-xs font-semibold text-[#111113]"
                >
                  {facets.colors.map((color) => (
                    <option key={color} value={color}>
                      {color}
                    </option>
                  ))}
                </select>
              </div>

              {/* Max Price Range */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#111113]">
                  <label htmlFor="filter-price">السعر الأقصى</label>
                  <span dir="ltr" className="inline-block font-latin tabular-nums text-[#D9381E]">
                    {filters.maxPrice ? formatDinarCompact(filters.maxPrice) : 'بدون حد'}
                  </span>
                </div>
                <input
                  id="filter-price"
                  type="range"
                  min={1000}
                  max={priceCeiling}
                  step={100}
                  value={filters.maxPrice ?? priceCeiling}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    onFiltersChange({
                      ...filters,
                      maxPrice: val >= priceCeiling ? null : val,
                    });
                  }}
                  className="mt-3 w-full accent-[#D9381E]"
                />
                <div className="mt-1 flex justify-between font-latin text-[11px] tabular-nums text-[#71717A]">
                  <span dir="ltr">1,000 DA</span>
                  <span dir="ltr">{formatDinarCompact(priceCeiling)}</span>
                </div>
              </div>

              {/* Availability Toggle */}
              <div className="flex flex-col justify-between">
                <span className="text-xs font-bold text-[#111113]">حالة التوفر</span>
                <label className="mt-2 flex min-h-[40px] cursor-pointer items-center gap-2.5 rounded-lg border border-[#111113]/12 bg-[#FAFAFA] px-3 text-xs font-semibold text-[#111113]">
                  <input
                    type="checkbox"
                    checked={filters.inStockOnly}
                    onChange={(e) =>
                      onFiltersChange({ ...filters, inStockOnly: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#D9381E]"
                  />
                  <span>عرض المتوفر بالمقاسات فقط</span>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Product Grid or Empty/Loading State */}
        {loading && products.length === 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="h-80 animate-pulse rounded-xl border border-[#111113]/8 bg-[#F2F2F4]"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="glass-surface mt-10 rounded-2xl px-6 py-14 text-center">
            <h3 className="text-lg font-extrabold text-[#111113]">لا توجد نتائج مطابقة لبحثك</h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#52525B]">
              جرّب تغيير كلمة البحث أو توسيع نطاق المقاس والسعر لعرض كل الموديلات المتوفرة في
              المتجر.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#111113] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#D9381E]"
            >
              إعادة ضبط الفلاتر
            </button>
          </div>
        ) : (
          <div
            className={`mt-8 grid gap-6 ${
              filteredProducts.length === 1
                ? 'mx-auto max-w-md grid-cols-1'
                : 'sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onQuickAdd={onQuickAdd}
                onQuickOrder={onQuickOrder}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
