'use client';

import { useEffect, useState, useCallback } from 'react';
import TransitionLink from './TransitionLink';

const STORAGE_KEY = 'anwen.cookie-consent.v1';

const DEFAULT_PREFS = {
  essential: true,
  preferences: false,
  analytics: false,
  marketing: false,
};

const CATEGORIES = [
  {
    key: 'essential',
    title: 'Essenciais',
    desc: 'Sustentam funções básicas: sessão, sacola e checkout. Sempre ativos.',
    locked: true,
  },
  {
    key: 'preferences',
    title: 'Preferências',
    desc: 'Lembram suas escolhas (idioma, peças favoritas, região).',
  },
  {
    key: 'analytics',
    title: 'Analíticos',
    desc: 'Nos ajudam a entender, de forma agregada, como o site é navegado.',
  },
  {
    key: 'marketing',
    title: 'Marketing',
    desc: 'Permitem comunicações relevantes da Anwen em outros sites.',
  },
];

function readStoredConsent() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

function storeConsent(prefs) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...prefs, updatedAt: new Date().toISOString() })
    );
  } catch {
    // Storage indisponível (modo privado, quota) — silenciamos.
  }
}

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);

  useEffect(() => {
    const stored = readStoredConsent();
    if (!stored) {
      setIsVisible(true);
    } else {
      setPrefs({ ...DEFAULT_PREFS, ...stored });
    }
    const openHandler = () => {
      const current = readStoredConsent();
      if (current) setPrefs({ ...DEFAULT_PREFS, ...current });
      setShowPrefs(true);
      setIsVisible(true);
    };
    window.addEventListener('anwen:open-cookie-preferences', openHandler);
    return () => window.removeEventListener('anwen:open-cookie-preferences', openHandler);
  }, []);

  const persist = useCallback((next) => {
    setPrefs(next);
    storeConsent(next);
    setIsVisible(false);
    setShowPrefs(false);
  }, []);

  const acceptAll = useCallback(() => {
    persist({ essential: true, preferences: true, analytics: true, marketing: true });
  }, [persist]);

  const rejectOptional = useCallback(() => {
    persist({ essential: true, preferences: false, analytics: false, marketing: false });
  }, [persist]);

  const savePreferences = useCallback(() => {
    persist({ ...prefs, essential: true });
  }, [persist, prefs]);

  const toggle = (key) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (!isVisible) return null;

  return (
    <div
      className="cookie-consent"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
    >
      <div className="cookie-consent-inner">
        <div className="cookie-consent-text">
          <span className="eyebrow">Sua privacidade · Anwen</span>
          <h2 id="cookie-consent-title" className="cookie-consent-title">
            <em>Pequenos cookies,</em> grande cuidado.
          </h2>
          <p>
            Usamos cookies para oferecer uma experiência mais íntima e segura — guardar sua
            sacola, lembrar suas preferências e refinar nossa curadoria. Você decide o que
            aceitar. Saiba mais na nossa{' '}
            <TransitionLink href="/politica-de-cookies">Política de Cookies</TransitionLink>.
          </p>
        </div>

        {showPrefs && (
          <ul className="cookie-prefs">
            {CATEGORIES.map((cat) => (
              <li key={cat.key} className="cookie-pref">
                <div className="cookie-pref-text">
                  <strong className="italic">{cat.title}</strong>
                  <span>{cat.desc}</span>
                </div>
                <label className="cookie-switch" aria-label={`Ativar cookies ${cat.title}`}>
                  <input
                    type="checkbox"
                    checked={prefs[cat.key]}
                    disabled={cat.locked}
                    onChange={() => !cat.locked && toggle(cat.key)}
                  />
                  <span className="cookie-switch-track" aria-hidden="true">
                    <span className="cookie-switch-thumb" />
                  </span>
                </label>
              </li>
            ))}
          </ul>
        )}

        <div className="cookie-consent-actions">
          {!showPrefs && (
            <button
              type="button"
              className="btn cookie-btn cookie-btn--ghost"
              onClick={() => setShowPrefs(true)}
            >
              Personalizar
            </button>
          )}
          {showPrefs && (
            <button
              type="button"
              className="btn cookie-btn cookie-btn--ghost"
              onClick={savePreferences}
            >
              Salvar escolhas
            </button>
          )}
          <button type="button" className="btn cookie-btn" onClick={rejectOptional}>
            Apenas essenciais
          </button>
          <button
            type="button"
            className="btn btn--solid cookie-btn"
            onClick={acceptAll}
          >
            Aceitar todos
          </button>
        </div>
      </div>
    </div>
  );
}
