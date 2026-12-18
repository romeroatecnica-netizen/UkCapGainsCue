import React, { useEffect, useState } from 'react';
import { PRIVACY_URL } from '../config/seo';
import { TranslationSchema } from '../i18n/types';

declare global {
  interface Window {
    googlefc?: unknown;
    __tcfapi?: unknown;
  }
}

/**
 * Clean zero-tracking configuration:
 * - No active analytics scripts
 * - No non-essential cookies or advertising storage
 * Therefore, the banner will NOT render unless optional analytics/non-essential storage is enabled.
 */
const HAS_ACTIVE_ANALYTICS = false;
const USES_NON_ESSENTIAL_STORAGE = false;
const CONSENT_STORAGE_KEY = 'bastelar_consent_pref_v1';

interface ConditionalPrivacyBannerProps {
  t: TranslationSchema;
}

export const ConditionalPrivacyBanner: React.FC<ConditionalPrivacyBannerProps> = ({ t }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Do not show any banner if there is no active analytics and no non-essential storage.
    if (!HAS_ACTIVE_ANALYTICS && !USES_NON_ESSENTIAL_STORAGE) {
      setVisible(false);
      return;
    }

    // Check if user already saved a consent choice
    try {
      const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (stored === 'all' || stored === 'essential') {
        setVisible(false);
        return;
      }
    } catch {
      // Ignore storage access errors
    }

    // Wait 1350ms to detect any external CMP (googlefc / __tcfapi) and yield control if present
    const timer = window.setTimeout(() => {
      const hasExternalCmp =
        typeof window.googlefc !== 'undefined' || typeof window.__tcfapi === 'function';
      if (hasExternalCmp) {
        setVisible(false);
        return;
      }
      setVisible(true);
    }, 1350);

    return () => window.clearTimeout(timer);
  }, []);

  const handleChoice = (choice: 'all' | 'essential') => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label={t.privacyBanner.title}
      className="no-print fixed inset-x-4 bottom-4 z-40 mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-4 shadow-lg sm:inset-x-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-slate-900">{t.privacyBanner.title}</p>
          <p className="text-xs leading-relaxed text-slate-600">
            {t.privacyBanner.description}{' '}
            <a href={PRIVACY_URL} className="font-medium text-[#1E40AF] hover:underline">
              {t.trust.privacyLinkLabel}
            </a>
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="h-9 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            {t.privacyBanner.essentialOnly}
          </button>
          <button
            type="button"
            onClick={() => handleChoice('all')}
            className="h-9 cursor-pointer rounded-lg bg-[#1E40AF] px-3 text-xs font-semibold text-white hover:bg-[#1E3A8A] whitespace-nowrap"
          >
            {t.privacyBanner.acceptAll}
          </button>
        </div>
      </div>
    </aside>
  );
};
