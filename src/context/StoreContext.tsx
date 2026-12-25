import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProductBySlug } from '../data/products';

export interface CartItem {
  productId: string;
  productSlug: string;
  productName: string;
  categoryName: string;
  packSize: string;
  shadeCode?: string;
  shadeName?: string;
  shadeHex?: string;
  quantity: number;
}

export interface SavedDesign {
  id: string;
  roomId: string;
  roomName: string;
  shadeId: string;
  shadeCode: string;
  shadeName: string;
  shadeHex: string;
  finish: string;
  savedAt: string;
}

export interface EnquiryDraft {
  productInterest?: string;
  shadeReference?: string;
  message?: string;
}

export interface ToastMessage {
  id: string;
  text: string;
}

const STORAGE_KEYS = {
  favourites: 'ovira_favourite_shades_v1',
  cart: 'ovira_enquiry_cart_v1',
  designs: 'ovira_saved_designs_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

interface StoreContextValue {
  // Routing
  currentPath: string;
  currentQuery: URLSearchParams;
  navigate: (to: string) => void;

  // Favourites
  favouriteShadeIds: string[];
  toggleFavouriteShade: (id: string, shadeName?: string) => void;
  isFavouriteShade: (id: string) => boolean;

  // Shade Comparison (max 4)
  compareShadeIds: string[];
  toggleCompareShade: (id: string) => void;
  clearCompareShades: () => void;

  // Product Comparison (max 3)
  compareProductIds: string[];
  toggleCompareProduct: (id: string) => void;
  clearCompareProducts: () => void;

  // Saved Visualizer Designs
  savedDesigns: SavedDesign[];
  saveDesign: (design: Omit<SavedDesign, 'id' | 'savedAt'>) => void;
  removeDesign: (id: string) => void;

  // Shortlist Cart
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  updateCartQty: (index: number, delta: number) => void;
  removeCartItem: (index: number) => void;
  clearCart: () => void;
  cartCount: number;

  // Overlays & modals
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  compareModalOpen: boolean;
  setCompareModalOpen: (open: boolean) => void;
  compareModalTab: 'colours' | 'products';
  setCompareModalTab: (tab: 'colours' | 'products') => void;
  legalModal: 'privacy' | 'terms' | null;
  setLegalModal: (val: 'privacy' | 'terms' | null) => void;

  // Enquiry Draft (pre-fills Contact / Get a Quote form)
  enquiryDraft: EnquiryDraft | null;
  openEnquiryWith: (draft: EnquiryDraft) => void;
  clearEnquiryDraft: () => void;

  // Toast
  toast: ToastMessage | null;
  showToast: (text: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function parseHashRoute(): { path: string; query: URLSearchParams } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '') {
    return { path: '/', query: new URLSearchParams() };
  }
  const [pathPart, queryPart] = raw.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  return { path: path || '/', query: new URLSearchParams(queryPart || '') };
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<{ path: string; query: URLSearchParams }>(() => parseHashRoute());
  const [favouriteShadeIds, setFavouriteShadeIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.favourites, ['purples-07', 'whites-off-whites-01', 'pinks-08']),
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, []),
  );
  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>(() =>
    readStorage<SavedDesign[]>(STORAGE_KEYS.designs, []),
  );

  const [compareShadeIds, setCompareShadeIds] = useState<string[]>([]);
  const [compareProductIds, setCompareProductIds] = useState<string[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [compareModalTab, setCompareModalTab] = useState<'colours' | 'products'>('colours');
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const [enquiryDraft, setEnquiryDraft] = useState<EnquiryDraft | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((text: string) => {
    setToast({ id: `${Date.now()}`, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Persist to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.favourites, JSON.stringify(favouriteShadeIds));
    } catch {
      // Ignore quota errors
    }
  }, [favouriteShadeIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cartItems));
    } catch {
      // Ignore quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.designs, JSON.stringify(savedDesigns));
    } catch {
      // Ignore quota errors
    }
  }, [savedDesigns]);

  // Listen to hash changes for browser back/forward navigation
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update SEO document title based on current route
  useEffect(() => {
    const p = route.path;
    let title = 'OVIRA PAINTS — Colours That Bring Life to Every Wall';
    if (p.startsWith('/colours/')) {
      title = 'Shade Details · OVIRA PAINTS Colour Studio';
    } else if (p === '/colours') {
      title = 'Explore Colours & Room Visualizer · OVIRA PAINTS';
    } else if (p.startsWith('/products/')) {
      const slug = p.replace('/products/', '');
      const prod = getProductBySlug(slug);
      title = prod ? `${prod.name} · OVIRA PAINTS` : 'Product Details · OVIRA PAINTS';
    } else if (p === '/products') {
      title = 'Paint Products Catalogue · OVIRA PAINTS';
    } else if (p === '/textures') {
      title = 'Textures & Designer Finishes · OVIRA PAINTS';
    } else if (p === '/inspiration') {
      title = 'Inspiration & Ideas · OVIRA PAINTS';
    } else if (p === '/about') {
      title = 'About Us · OVIRA PAINTS';
    } else if (p === '/dealers') {
      title = 'Find a Dealer · OVIRA PAINTS';
    } else if (p === '/contact') {
      title = 'Get a Quote & Contact · OVIRA PAINTS';
    }
    document.title = title;
  }, [route.path]);

  const navigate = useCallback((to: string) => {
    const normalized = to.startsWith('/') ? to : `/${to}`;
    window.location.hash = `#${normalized}`;
    const [pathPart, queryPart] = normalized.split('?');
    setRoute({ path: pathPart || '/', query: new URLSearchParams(queryPart || '') });
    setSearchOpen(false);
    setCartOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleFavouriteShade = useCallback(
    (id: string, shadeName?: string) => {
      setFavouriteShadeIds((prev) => {
        if (prev.includes(id)) {
          showToast(shadeName ? `Removed ${shadeName} from favourites` : 'Removed from favourites');
          return prev.filter((item) => item !== id);
        }
        showToast(shadeName ? `Saved ${shadeName} to favourites` : 'Saved to favourites');
        return [id, ...prev];
      });
    },
    [showToast],
  );

  const isFavouriteShade = useCallback(
    (id: string) => favouriteShadeIds.includes(id),
    [favouriteShadeIds],
  );

  const toggleCompareShade = useCallback(
    (id: string) => {
      setCompareShadeIds((prev) => {
        if (prev.includes(id)) {
          return prev.filter((item) => item !== id);
        }
        if (prev.length >= 4) {
          showToast('You can compare up to 4 shades at once');
          return prev;
        }
        setCompareModalTab('colours');
        return [...prev, id];
      });
    },
    [showToast],
  );

  const clearCompareShades = useCallback(() => setCompareShadeIds([]), []);

  const toggleCompareProduct = useCallback(
    (id: string) => {
      setCompareProductIds((prev) => {
        if (prev.includes(id)) {
          return prev.filter((item) => item !== id);
        }
        if (prev.length >= 3) {
          showToast('You can compare up to 3 products at once');
          return prev;
        }
        setCompareModalTab('products');
        return [...prev, id];
      });
    },
    [showToast],
  );

  const clearCompareProducts = useCallback(() => setCompareProductIds([]), []);

  const saveDesign = useCallback(
    (design: Omit<SavedDesign, 'id' | 'savedAt'>) => {
      const entry: SavedDesign = {
        ...design,
        id: `des-${Date.now()}`,
        savedAt: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      };
      setSavedDesigns((prev) => [entry, ...prev].slice(0, 12));
      showToast(`Saved ${design.roomName} design with ${design.shadeName}`);
    },
    [showToast],
  );

  const removeDesign = useCallback((id: string) => {
    setSavedDesigns((prev) => prev.filter((d) => d.id !== id));
  }, []);

  const addToCart = useCallback(
    (item: Omit<CartItem, 'quantity'>) => {
      setCartItems((prev) => {
        const idx = prev.findIndex(
          (i) =>
            i.productId === item.productId &&
            i.packSize === item.packSize &&
            (i.shadeCode || '') === (item.shadeCode || ''),
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          return next;
        }
        return [...prev, { ...item, quantity: 1 }];
      });
      showToast(`Added ${item.productName} (${item.packSize}) to enquiry shortlist`);
      setCartOpen(true);
    },
    [showToast],
  );

  const updateCartQty = useCallback((index: number, delta: number) => {
    setCartItems((prev) => {
      const next = [...prev];
      const item = next[index];
      if (!item) return prev;
      const newQty = item.quantity + delta;
      if (newQty <= 0) {
        return prev.filter((_, i) => i !== index);
      }
      next[index] = { ...item, quantity: newQty };
      return next;
    });
  }, []);

  const removeCartItem = useCallback((index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const openEnquiryWith = useCallback(
    (draft: EnquiryDraft) => {
      setEnquiryDraft(draft);
      navigate('/contact');
    },
    [navigate],
  );

  const clearEnquiryDraft = useCallback(() => setEnquiryDraft(null), []);

  return (
    <StoreContext.Provider
      value={{
        currentPath: route.path,
        currentQuery: route.query,
        navigate,
        favouriteShadeIds,
        toggleFavouriteShade,
        isFavouriteShade,
        compareShadeIds,
        toggleCompareShade,
        clearCompareShades,
        compareProductIds,
        toggleCompareProduct,
        clearCompareProducts,
        savedDesigns,
        saveDesign,
        removeDesign,
        cartItems,
        addToCart,
        updateCartQty,
        removeCartItem,
        clearCart,
        cartCount,
        searchOpen,
        setSearchOpen,
        cartOpen,
        setCartOpen,
        compareModalOpen,
        setCompareModalOpen,
        compareModalTab,
        setCompareModalTab,
        legalModal,
        setLegalModal,
        enquiryDraft,
        openEnquiryWith,
        clearEnquiryDraft,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
