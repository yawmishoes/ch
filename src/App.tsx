import { useCallback, useEffect, useMemo, useState } from 'react';
import { BrandStorySection } from './components/BrandStorySection';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { FALLBACK_PRODUCTS } from './data/fallbackProducts';
import { fetchProductsFromGoogleSheets } from './services/googleSheetsOrder';
import type { CartItem, CatalogFilters, Product } from './types/store';
import { extractCatalogFacets } from './utils/catalog';

const CART_STORAGE_KEY = 'yawmi_shoes_cart_v1';

const DEFAULT_FILTERS: CatalogFilters = {
  search: '',
  category: 'الكل',
  size: null,
  color: 'الكل',
  maxPrice: null,
  inStockOnly: false,
  sort: 'default',
};

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [products, setProducts] = useState<Product[]>(FALLBACK_PRODUCTS);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [filters, setFilters] = useState<CatalogFilters>(DEFAULT_FILTERS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const loadProducts = useCallback(async () => {
    setLoadingProducts(true);
    const result = await fetchProductsFromGoogleSheets();
    setProducts(result.products);
    setLoadingProducts(false);
  }, []);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const facets = useMemo(() => extractCatalogFacets(products), [products]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const handleAddToCart = useCallback(
    (
      product: Product,
      size: number,
      color: string,
      quantity: number,
      openDrawer = false,
    ) => {
      const key = `${product.id}__${size}__${color}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
              : item,
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size,
            color,
            quantity,
          },
        ];
      });
      setSelectedProduct(null);
      if (openDrawer) {
        setCartOpen(true);
      }
      setToastMessage(`تمت إضافة ${product.name} (مقاس ${size}) إلى السلة`);
    },
    [],
  );

  const handleQuickAdd = useCallback(
    (product: Product, size: number) => {
      const defaultColor = product.colors[0] || 'أسود';
      handleAddToCart(product, size, defaultColor, 1, false);
    },
    [handleAddToCart],
  );

  const handleQuickOrder = useCallback(
    (product: Product, size: number) => {
      const defaultColor = product.colors[0] || 'أسود';
      handleAddToCart(product, size, defaultColor, 1, true);
    },
    [handleAddToCart],
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleFilterBestSellers = useCallback(() => {
    setFilters({ ...DEFAULT_FILTERS, search: 'الأكثر طلباً' });
  }, []);

  const handleExploreNew = useCallback(() => {
    setFilters({ ...DEFAULT_FILTERS, search: 'جديد' });
  }, []);

  return (
    <div className="min-h-screen text-[#111113]">
      <Header
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onFilterBestSellers={handleFilterBestSellers}
      />

      <main>
        <HeroSection onExploreNew={handleExploreNew} />

        <CatalogSection
          products={products}
          loading={loadingProducts}
          filters={filters}
          onFiltersChange={setFilters}
          onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
          onQuickOrder={handleQuickOrder}
          onRefreshProducts={() => {
            void loadProducts();
          }}
        />

        <BrandStorySection />
      </main>

      <Footer
        categories={facets.categories}
        onSelectCategory={(category) => setFilters({ ...DEFAULT_FILTERS, category })}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(product, size, color, quantity) =>
          handleAddToCart(product, size, color, quantity, false)
        }
        onOrderNow={(product, size, color, quantity) =>
          handleAddToCart(product, size, color, quantity, true)
        }
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 z-40 flex items-center gap-3 rounded-xl bg-[#111113] px-4 py-2.5 text-xs font-bold text-white shadow-xl"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="rounded-md bg-[#D9381E] px-2.5 py-1 text-[11px] font-bold text-white transition-colors hover:bg-[#B82D16]"
          >
            عرض السلة
          </button>
        </div>
      )}
    </div>
  );
}
