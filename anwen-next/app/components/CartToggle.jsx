'use client';

import { useEffect, useState } from 'react';
import { useCart } from '../lib/cart-context';

export default function CartToggle({ className = '' }) {
  const cart = useCart();
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (!cart.pulseTick) return;
    setPulse(false);
    const id = window.requestAnimationFrame(() => setPulse(true));
    const t = window.setTimeout(() => setPulse(false), 450);
    return () => {
      window.cancelAnimationFrame(id);
      window.clearTimeout(t);
    };
  }, [cart.pulseTick]);

  return (
    <button
      type="button"
      className={`cart-toggle${pulse ? ' is-pulse' : ''} ${className}`.trim()}
      aria-label="Abrir sacola"
      onClick={cart.toggleDrawer}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d="M5 8 L 19 8 L 17.5 20 L 6.5 20 Z" />
        <path d="M9 8 V 6 a 3 3 0 0 1 6 0 V 8" />
      </svg>
      <span className={`cart-count${cart.count === 0 ? ' is-hidden' : ''}`} aria-live="polite">
        {cart.count}
      </span>
    </button>
  );
}
