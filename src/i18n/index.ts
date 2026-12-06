import { LanguageCode, SUPPORTED_LANGUAGES } from '../config/seo';
import { TranslationMap } from './types';
import { en } from './locales/en';
import { es } from './locales/es';
import { fr, de, pt } from './locales/fr_de_pt';
import { ar, hi, ru } from './locales/ar_hi_ru';
import { zh, ja } from './locales/zh_ja';

export const TRANSLATIONS: TranslationMap = {
  en,
  es,
  fr,
  de,
  pt,
  ar,
  hi,
  ru,
  zh,
  ja,
};

export const LANG_STORAGE_KEY = 'ukcapgainscue_lang_v1';

export function isSupportedLang(code: string | null | undefined): code is LanguageCode {
  if (!code) return false;
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(code.toLowerCase());
}

export function detectInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'en';

  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang')?.toLowerCase();
  if (isSupportedLang(queryLang)) {
    return queryLang;
  }

  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY)?.toLowerCase();
    if (isSupportedLang(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage read restrictions
  }

  const navLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const raw of navLangs) {
    if (!raw) continue;
    const base = raw.split('-')[0].toLowerCase();
    if (isSupportedLang(base)) {
      return base;
    }
  }

  return 'en';
}
