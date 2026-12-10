import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import {
  CartItem,
  Language,
  MarketCountryCode,
  Product,
  ToastMessage,
} from '../types/jewellery';

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  language: Language;
  country: MarketCountryCode;
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  toasts: ToastMessage[];
  cartCount: number;
  cartSubtotalQAR: number;
  setLanguage: (lang: Language) => void;
  setCountry: (code: MarketCountryCode) => void;
  setIsCartOpen: (open: boolean) => void;
  setIsWishlistOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  addToCart: (productId: string, variantId?: string, quantity?: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  showToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_STORAGE_KEY = 'aabha_cart_v1';
const WISHLIST_STORAGE_KEY = 'aabha_wishlist_v1';
const LANG_STORAGE_KEY = 'aabha_lang_v1';
const COUNTRY_STORAGE_KEY = 'aabha_country_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [language, setLanguageState] = useState<Language>(() =>
    readStorage<Language>(LANG_STORAGE_KEY, 'en')
  );
  const [country, setCountryState] = useState<MarketCountryCode>(() =>
    readStorage<MarketCountryCode>(COUNTRY_STORAGE_KEY, 'QA')
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, JSON.stringify(language));
    } catch {
      // Ignore storage quota errors
    }
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COUNTRY_STORAGE_KEY, JSON.stringify(country));
    } catch {
      // Ignore storage quota errors
    }
  }, [country]);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const showToast = (message: string, type: ToastMessage['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    window.setTimeout(() => {
      dismissToast(id);
    }, 3400);
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const setCountry = (code: MarketCountryCode) => {
    setCountryState(code);
    showToast(
      code === 'QA'
        ? 'Market set to Qatar (QAR).'
        : `Region updated to ${code}. Reference currency remains QAR.`,
      'info'
    );
  };

  const addToCart = (productId: string, variantId?: string, quantity = 1) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const chosenVariantId = variantId ?? product.variants[0]?.id;
    if (!chosenVariantId) return;

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === productId && item.variantId === chosenVariantId
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { productId, variantId: chosenVariantId, quantity }];
    });

    showToast(`${product.name} added to your shopping bag.`, 'success');
  };

  const removeFromCart = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
    showToast('Item removed from your bag.', 'info');
  };

  const updateQuantity = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`${product.name} removed from wishlist.`, 'info');
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`${product.name} saved to your wishlist.`, 'success');
      return [...prev, productId];
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotalQAR = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return sum;
      const variant = product.variants.find((v) => v.id === item.variantId);
      const unitPrice = variant ? variant.priceQAR : product.priceQAR;
      return sum + unitPrice * item.quantity;
    }, 0);
  }, [cart]);

  const value: StoreContextValue = {
    cart,
    wishlist,
    language,
    country,
    isCartOpen,
    isWishlistOpen,
    isSearchOpen,
    quickViewProduct,
    toasts,
    cartCount,
    cartSubtotalQAR,
    setLanguage,
    setCountry,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
    setQuickViewProduct,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleWishlist,
    isInWishlist,
    showToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside a StoreProvider');
  }
  return ctx;
}
