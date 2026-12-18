export const CANONICAL_ORIGIN = 'https://bastelar.com/uk/ukcapgainscue/';
export const HUB_ORIGIN = 'https://bastelar.com/';
export const PRIVACY_URL = 'https://bastelar.com/privacy/';
export const CONTACT_EMAIL = 'contacto@bastelar.com';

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

export const LANGUAGE_LABELS: Record<
  LanguageCode,
  { name: string; nativeName: string; ogLocale: string; dir: 'ltr' | 'rtl' }
> = {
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

export interface RelatedToolItem {
  id: string;
  name: string;
  url: string;
  descriptions: Partial<Record<LanguageCode, string>> & { en: string };
}

export const RELATED_TOOLS: RelatedToolItem[] = [
  {
    id: 'ukstampdutycue',
    name: 'UkStampDutyCue',
    url: 'https://bastelar.com/uk/ukstampdutycue/',
    descriptions: {
      en: 'Practical SDLT, LBTT & LTT residential purchase duty simulator with additional-property and first-time buyer bands.',
      es: 'Simulador práctico de impuestos de compra en Reino Unido (SDLT, LBTT y LTT) con tramos de primera y segunda vivienda.',
      fr: 'Simulateur pratique des droits d’acquisition britanniques (SDLT, LBTT et LTT) par tranche résidentielle.',
      de: 'Praxisnaher UK-Grunderwerbsteuer-Simulator für SDLT, LBTT und LTT mit Erstkäufer- und Zusatzstufen.',
      pt: 'Simulador prático de impostos de aquisição no Reino Unido (SDLT, LBTT e LTT) por escalão.',
    },
  },
  {
    id: 'ukbuytoletcue',
    name: 'UkBuyToLetCue',
    url: 'https://bastelar.com/uk/ukbuytoletcue/',
    descriptions: {
      en: 'UK landlord rental yield, Section 24 finance credit, and net cash-flow comparator for buy-to-let planning.',
      es: 'Comparador de rentabilidad de alquiler en Reino Unido, crédito fiscal Section 24 y flujo neto para propietarios.',
      fr: 'Comparateur de rendement locatif UK, crédit fiscal Section 24 et trésorerie nette Buy-to-Let.',
      de: 'Vergleichs-Guide für britische Mietrendite, Section-24-Steuergutschrift und Netto-Cashflow.',
      pt: 'Comparador de rentabilidade de arrendamento no Reino Unido, crédito Section 24 e fluxo de caixa líquido.',
    },
  },
  {
    id: 'ukdividendcue',
    name: 'UkDividendCue',
    url: 'https://bastelar.com/uk/ukdividendcue/',
    descriptions: {
      en: 'Decision guide comparing UK director salary, dividend allowances, and basic vs. higher rate thresholds.',
      es: 'Esquema de decisión que compara salario de director, exenciones de dividendos y tramos fiscales UK.',
      fr: 'Guide de décision comparant rémunération de dirigeant, dividendes et seuils fiscaux britanniques.',
      de: 'Entscheidungs-Guide für Geschäftsführergehalt, Dividendenfreibeträge und britische Einkommensstufen.',
      pt: 'Guia de decisão para comparar salário de diretor, dividendos e limites de escalões no Reino Unido.',
    },
  },
  {
    id: 'ukinheritancecue',
    name: 'UkInheritanceCue',
    url: 'https://bastelar.com/uk/ukinheritancecue/',
    descriptions: {
      en: 'Estate planning walkthrough for UK Nil-Rate Band, Residence Nil-Rate Band (RNRB), and 7-year gift taper relief.',
      es: 'Recorrido práctico sobre sucesiones en Reino Unido: Nil-Rate Band, RNRB y regla de donaciones a 7 años.',
      fr: 'Parcours pratique sur les seuils successoraux UK (Nil-Rate Band, RNRB) et donations sur 7 ans.',
      de: 'Praxis-Guide zu britischen Freibeträgen (Nil-Rate Band, RNRB) und 7-Jahres-Schenkungsregeln.',
      pt: 'Guia prático de sucessões no Reino Unido: Nil-Rate Band, RNRB e alívio gradual de 7 anos.',
    },
  },
];

/**
 * Returns the fixed clean canonical URL without query parameters (?lang= / ?page=).
 */
export function getCanonicalUrl(): string {
  return CANONICAL_ORIGIN;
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
  const canonicalUrl = getCanonicalUrl();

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

  // Fixed clean canonical link (never contains ?lang= or ?page=)
  let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  // Clean hreflang alternates pointing strictly to CANONICAL_ORIGIN without query params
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

  ensureAlternate('x-default', canonicalUrl);
  for (const code of SUPPORTED_LANGUAGES) {
    ensureAlternate(code, canonicalUrl);
  }

  // Dynamic JSON-LD (WebApplication + HowTo + FAQPage) fixed on canonicalUrl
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
        publisher: {
          '@type': 'Organization',
          name: 'Bastelar Digital',
          url: HUB_ORIGIN,
        },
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
