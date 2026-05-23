'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { findBySlug, FREE_SHIPPING_THRESHOLD } from './products';

const STORAGE_KEY = 'anwen:cart:v1';

const CartContext = createContext(null);

function loadFromStorage() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveToStorage(items) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pulseTick, setPulseTick] = useState(0);

  // Hidrata do localStorage no client (evita mismatch SSR)
  useEffect(() => {
    setItems(loadFromStorage());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveToStorage(items);
  }, [items, hydrated]);

  // Trava scroll do body quando o drawer está aberto
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.classList.toggle('cart-open', drawerOpen);
  }, [drawerOpen]);

  // Esc fecha o drawer
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const add = useCallback((slug, size, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((it) => it.slug === slug && it.size === size);
      if (existing) {
        return prev.map((it) =>
          it.slug === slug && it.size === size ? { ...it, qty: it.qty + qty } : it,
        );
      }
      return [...prev, { slug, size: size || 'Único', qty }];
    });
    setDrawerOpen(true);
    setPulseTick((t) => t + 1);
  }, []);

  const update = useCallback((slug, size, qty) => {
    setItems((prev) => {
      const next = prev
        .map((it) => (it.slug === slug && it.size === size ? { ...it, qty: Math.max(0, qty) } : it))
        .filter((it) => it.qty > 0);
      return next;
    });
  }, []);

  const remove = useCallback((slug, size) => {
    setItems((prev) => prev.filter((it) => !(it.slug === slug && it.size === size)));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => setDrawerOpen((v) => !v), []);

  const count = useMemo(() => items.reduce((acc, it) => acc + it.qty, 0), [items]);

  const subtotal = useMemo(
    () =>
      items.reduce((acc, it) => {
        const p = findBySlug(it.slug);
        return acc + (p ? p.price * it.qty : 0);
      }, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      count,
      subtotal,
      hydrated,
      drawerOpen,
      pulseTick,
      add,
      update,
      remove,
      clear,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    }),
    [
      items,
      count,
      subtotal,
      hydrated,
      drawerOpen,
      pulseTick,
      add,
      update,
      remove,
      clear,
      openDrawer,
      closeDrawer,
      toggleDrawer,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart deve ser usado dentro de <CartProvider>');
  return ctx;
}
