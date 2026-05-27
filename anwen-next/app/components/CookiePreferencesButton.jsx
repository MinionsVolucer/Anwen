'use client';

export default function CookiePreferencesButton({ className = 'footer-cookie-btn', children }) {
  const handleClick = () => {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(new CustomEvent('anwen:open-cookie-preferences'));
  };
  return (
    <button type="button" className={className} onClick={handleClick}>
      {children ?? 'Gerenciar cookies'}
    </button>
  );
}
