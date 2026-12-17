export const CANONICAL_ORIGIN = 'https://bastelar.com/uk/ukcapgainscue/';

export const SUPPORTED_LANGUAGES = [
  'en',
  'es',
  'fr',
  'de',
  'pt',
  'ar',
  'hi',
  'ru',
  'zh',
  'ja',
] as const;

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number];

export const LANGUAGE_LABELS: Record<LanguageCode, { name: string; nativeName: string; ogLocale: string; dir: 'ltr' | 'rtl' }> = {
  en: { name: 'English', nativeName: 'English', ogLocale: 'en_GB', dir: 'ltr' },
  es: { name: 'Spanish', nativeName: 'Español', ogLocale: 'es_ES', dir: 'ltr' },
  fr: { name: 'French', nativeName: 'Français', ogLocale: 'fr_FR', dir: 'ltr' },
  de: { name: 'German', nativeName: 'Deutsch', ogLocale: 'de_DE', dir: 'ltr' },
  pt: { name: 'Portuguese', nativeName: 'Português', ogLocale: 'pt_PT', dir: 'ltr' },
  ar: { name: 'Arabic', nativeName: 'العربية', ogLocale: 'ar_AE', dir: 'rtl' },
  hi: { name: 'Hindi', nativeName: 'हिन्दी', ogLocale: 'hi_IN', dir: 'ltr' },
  ru: { name: 'Russian', nativeName: 'Русский', ogLocale: 'ru_RU', dir: 'ltr' },
  zh: { name: 'Chinese', nativeName: '中文', ogLocale: 'zh_CN', dir: 'ltr' },
  ja: { name: 'Japanese', nativeName: '日本語', ogLocale: 'ja_JP', dir: 'ltr' },
};

export function getCanonicalUrlForLang(lang: LanguageCode): string {
  return lang === 'en' ? CANONICAL_ORIGIN : `${CANONICAL_ORIGIN}?lang=${lang}`;
}

export interface DynamicSeoPayload {
  lang: LanguageCode;
  title: string;
  description: string;
  appName: string;
  howToSteps: Array<{ name: string; text: string }>;
  faqs: Array<{ q: string; a: string }>;
}

export function syncHeadSeo(payload: DynamicSeoPayload): void {
  if (typeof document === 'undefined') return;

  const { lang, title, description, appName, howToSteps, faqs } = payload;
  const langMeta = LANGUAGE_LABELS[lang];
  const canonicalUrl = getCanonicalUrlForLang(lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = langMeta.dir;
  document.title = title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[property="og:locale"]', 'property', 'og:locale', langMeta.ogLocale);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  // Canonical link
  let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  // Hreflang alternates using CANONICAL_ORIGIN exclusively
  const ensureAlternate = (hreflang: string, href: string) => {
    let link = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${hreflang}"]`);
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', hreflang);
      document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  };

  ensureAlternate('x-default', CANONICAL_ORIGIN);
  for (const code of SUPPORTED_LANGUAGES) {
    ensureAlternate(code, getCanonicalUrlForLang(code));
  }

  // Dynamic JSON-LD (WebApplication + HowTo + FAQPage)
  const jsonLdId = 'ukcapgainscue-jsonld';
  let scriptEl = document.getElementById(jsonLdId) as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = jsonLdId;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${canonicalUrl}#webapp`,
        name: appName,
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        inLanguage: lang,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript',
        description,
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'GBP',
        },
      },
      {
        '@type': 'HowTo',
        '@id': `${canonicalUrl}#howto`,
        mainEntityOfPage: canonicalUrl,
        name: title,
        description,
        inLanguage: lang,
        step: howToSteps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.name,
          text: step.text,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntityOfPage: canonicalUrl,
        inLanguage: lang,
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  scriptEl.textContent = JSON.stringify(graph);
}
