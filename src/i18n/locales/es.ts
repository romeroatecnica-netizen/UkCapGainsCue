import { TranslationSchema } from '../types';

export const es: TranslationSchema = {
  seoTitle: 'UkCapGainsCue — Simulador y Guía de UK Capital Gains Tax y PRR',
  seoDescription:
    'Simulador práctico y guía de ganancias de capital en Reino Unido (UK CGT): modela Private Residence Relief (PRR), costes admisibles y reparto entre ejercicios fiscales en tu navegador.',
  appName: 'UkCapGainsCue',
  nav: {
    backToHub: 'Volver al catálogo · bastelar.com',
    simulator: 'Simulador',
    prrCosts: 'PRR y Costes',
    timingSplit: 'Comparativa Fiscal',
    taxGuide: 'Guía Práctica',
    faq: 'Preguntas',
    printBtn: 'Imprimir Resumen',
  },
  hero: {
    kicker: 'UK Capital Gains Tax · Private Residence Relief · Costes Admisibles · Comparativa Anual',
    h1: 'Simulador y Comparador de Ganancias de Capital UK (CGT), PRR y Timing Fiscal',
    subtitle:
      'Modela el margen de tu tramo básico frente al superior, la fracción exenta por Private Residence Relief (PRR), SDLT y mejoras de capital, y compara vender hoy frente a repartir o aplazar al siguiente ejercicio fiscal.',
    privacyBanner:
      'Motor local sin envíos a servidores: nunca introduzcas UTR, NINO, direcciones reales, cuentas bancarias ni credenciales.',
  },
  presets: {
    label: 'Escenarios Rápidos',
    items: {
      former_home_btl: {
        title: 'Vivienda Habitual Pasada a Alquiler',
        meta: '120m Total · 60m Residencia · £420k',
      },
      pure_btl: {
        title: 'Venta Buy-to-Let Pura',
        meta: '£360k · £25k Mejoras · Tramo Superior',
      },
      shares_etf: {
        title: 'Cartera de Acciones y ETFs',
        meta: '£95k Ganancia · Margen Tramo Básico',
      },
      two_year_split: {
        title: 'Reparto en Dos Ejercicios',
        meta: '50% Actual / 50% Siguiente Año',
      },
    },
  },
  kpis: {
    netCapitalGain: 'Ganancia Neta (Antes de PRR)',
    beforePrrAndAea: 'Venta menos compra y costes admisibles',
    prrExempt: 'Exención por PRR',
    ofNetGain: 'de la ganancia exenta',
    estimatedCgt: 'CGT Estimado a Pagar',
    basicPortion: 'Tramo Básico',
    higherPortion: 'Tramo Superior',
    timingDifference: 'Diferencia por Timing',
    savesBySplitting: 'Ahorro estimado frente a vender en 1 año',
    sameOrHigher: 'Diferencia frente a venta única',
    capitalLossLabel: 'Pérdida de capital compensable (sin CGT)',
  },
  inputs: {
    assetAndIncomeTitle: '1. Tipo de Activo, Ejercicio y Renta Anual',
    assetCategory: 'Categoría de Activo',
    assetCategories: {
      residential_property: 'Vivienda Residencial',
      buy_to_let: 'Inmueble Buy-to-Let (Alquiler)',
      shares_etf: 'Acciones / ETFs / Fondos',
    },
    taxYear: 'Ejercicio Fiscal UK',
    annualTaxableIncome: 'Renta Anual Gravable (£)',
    incomeExcludesPA: 'La cifra ya excluye la deducción personal de £12,570',
    basicThresholdHint: 'Límite tramo básico',
    remainingHeadroomHint: 'Margen disponible en tramo básico',
    proceedsAndCostsTitle: '2. Precio de Venta y Costes Admisibles',
    saleProceeds: 'Precio de Venta / Transmisión (£)',
    purchasePrice: 'Precio de Compra / Coste Base (£)',
    initialPropertyTax: 'Impuesto Inicial de Compra: SDLT / LBTT / LTT (£)',
    initialPropertyTaxShares: 'Stamp Duty / SDRT en Compra (£)',
    legalFees: 'Honorarios Legales / Conveyancing / Bróker (£)',
    capitalImprovements: 'Reformas de Mejora de Capital (£)',
    capitalImprovementsHint: 'Solo ampliaciones o mejoras estructurales permanentes (no reparaciones ordinarias).',
    sellingFees: 'Comisiones de Agencia / Venta (£)',
    annualExemptAmount: 'Exención Anual (Annual Exempt Amount) (£)',
    otherGainsInYear: 'Otras Ganancias Netas en el Mismo Año (£)',
    prrModuleTitle: '3. Cronología de Private Residence Relief (PRR)',
    prrNotApplicableShares:
      'Private Residence Relief (PRR) solo aplica a viviendas residenciales ocupadas como residencia principal, no a acciones, ETFs o fondos.',
    prrNoOccupationNote:
      'Al ser 0 meses de residencia efectiva, no aplica PRR ni la exención final de 9 meses.',
    totalOwnershipMonths: 'Meses Totales de Propiedad',
    actualOccupationMonths: 'Meses de Residencia Efectiva',
    permittedAbsenceMonths: 'Meses de Ausencia Permitida',
    finalPeriodMonths: 'Periodo Final Exento (Meses, est. 9)',
    prrExemptMonthsLabel: 'Meses Exentos por PRR',
    prrTaxableMonthsLabel: 'Meses Alquilados / No Exentos',
    prrFractionLabel: 'Fracción Exenta',
    timingTitle: '4. Simulador de Reparto o Aplazamiento Fiscal',
    timingStrategy: 'Estrategia Comparativa',
    splitMode: 'Repartir en 2 Ejercicios',
    deferMode: 'Aplazar 100% al Siguiente Año',
    splitCurrentYearPct: 'Vendido en Ejercicio Actual (%)',
    splitNextYearPct: 'Aplazado al Siguiente Ejercicio (%)',
    useCustomNextYearIncome: 'Modelar distinta renta el próximo ejercicio',
    nextYearTaxableIncome: 'Renta Gravable Próximo Año (£)',
    nextYearAea: 'Exención Anual Próximo Año (£)',
    nextYearOtherGains: 'Otras Ganancias Próximo Año (£)',
    propertySplitHint:
      'Nota: Una vivienda única suele transmitirse en un único intercambio de contratos (aplazar mueve el 100% al año siguiente), mientras que acciones y ETFs pueden dividirse antes y después del 5 de abril.',
    notesTitle: 'Notas del Escenario (Solo Local)',
    notesPlaceholder: 'Supuestos de planificación, resumen de facturas de mejora o fechas clave...',
    notesPrivacyHint: 'Guardado localmente en tu navegador. No introduzcas identificadores personales ni direcciones.',
  },
  breakdown: {
    ledgerTitle: 'Desglose Contable y Tramos CGT',
    grossGain: 'Ganancia Bruta (Venta − Compra)',
    lessAllowableCosts: 'Menos: Costes Admisibles de Compra, Mejora y Venta',
    netGainBeforePrr: 'Ganancia Neta Antes de Exenciones',
    lessPrrRelief: 'Menos: Private Residence Relief (PRR)',
    chargeableBeforeAea: 'Ganancia Sujeta Antes de Exención Anual',
    lessAeaApplied: 'Menos: Exención Anual (AEA) Aplicada',
    netTaxableGain: 'Ganancia Neta Gravable',
    basicRateBand: 'Tributación al Tipo Básico',
    higherRateBand: 'Tributación al Tipo Superior',
    totalCgtPayable: 'CGT Total Estimado a Pagar',
    effectiveRate: 'Tipo Efectivo sobre Ganancia Sujeta',
    comparisonTitle: 'Ejercicio Actual vs. Reparto o Aplazamiento',
    scenarioSingleYear: '100% en Ejercicio Actual',
    scenarioSplitDefer: 'Estrategia Repartida / Aplazada',
    year1Tax: 'CGT Ejercicio Actual',
    year2Tax: 'CGT Próximo Ejercicio',
    combinedTax: 'CGT Combinado (2 Ejercicios)',
    netSavings: 'Diferencia Fiscal Estimada',
  },
  charts: {
    visualTitle: 'Distribución de Ganancia, PRR y Comparativa Anual',
    waterfallTitle: 'Composición de la Ganancia Bruta',
    timingChartTitle: 'CGT Año Actual vs. Estrategia Repartida / Aplazada',
    schematicTitle: 'Flujo Determinista de UkCapGainsCue',
    schematicSubtitle: 'Esquema de seis pasos ejecutado íntegramente en tu navegador',
    stepProceeds: '1. Venta − Compra',
    stepCosts: '2. Costes Admisibles',
    stepPrr: '3. Fracción Meses PRR',
    stepAea: '4. Exención Anual',
    stepBands: '5. Tramo Básico vs Superior',
    stepTiming: '6. Timing Fiscal',
    legendCosts: 'Costes Admisibles',
    legendPrr: 'Exento PRR',
    legendAea: 'Exención Anual',
    legendBasicTax: 'CGT Tramo Básico',
    legendHigherTax: 'CGT Tramo Superior',
    legendNetKept: 'Ganancia Neta Tras CGT',
  },
  actions: {
    copyLink: 'Copiar Enlace',
    copiedLink: 'Enlace Copiado',
    shareWhatsapp: 'WhatsApp',
    whatsappMessage: 'Estimación UK CGT en UkCapGainsCue:',
    exportJson: 'Exportar JSON',
    importJson: 'Importar JSON',
    importError: 'Archivo JSON no válido. Exporta primero un escenario desde UkCapGainsCue.',
    exportCsv: 'Exportar CSV',
    printSummary: 'Imprimir',
    resetDefaults: 'Restablecer',
    languageLabel: 'Idioma',
  },
  guide: {
    title: 'Guía Práctica de UK Capital Gains Tax, PRR y Timing entre Ejercicios',
    subtitle:
      'Qué resuelve este simulador, recorrido paso a paso, ejemplos prácticos y reglas de HMRC para vivienda residencial, Buy-to-Let y carteras de inversión.',
    sections: [
      {
        heading: '1. Qué Resuelve Este Simulador y Cómo Funcionan los Tramos CGT en UK',
        intro:
          'UkCapGainsCue permite a propietarios, arrendadores e inversores minoristas estimar su exposición al Capital Gains Tax británico antes de intercambiar contratos o vender títulos. En Reino Unido, la ganancia gravable se suma encima de tu renta anual imponible del ejercicio (6 de abril al 5 de abril).',
        subsections: [
          {
            subheading: 'Margen de Banda Básica frente a Tramo Superior',
            body: 'En Inglaterra, Gales e Irlanda del Norte, el mínimo personal (£12,570) sumado a la banda básica (£37,700) establece el límite en £50,270. Si tu renta gravable total es £35,000, dispones de £15,270 de margen básico: esa porción de ganancia tributa al 18% y el exceso sobre £50,270 tributa al 24%.',
          },
          {
            subheading: 'Vivienda / Buy-to-Let frente a Acciones y ETFs',
            body: 'Aunque los tipos generales coinciden en el 18% (básico) y 24% (superior) para ambos activos, las obligaciones difieren: los inmuebles residenciales exigen declaración y pago ante HMRC en 60 días desde la escritura (completion) y pueden optar a PRR, mientras que las acciones y ETFs tributan vía Self Assessment bajo la regla de los 30 días (bed and breakfasting).',
          },
        ],
      },
      {
        heading: '2. Uso Paso a Paso para Modelar tu Operación',
        intro:
          'Sigue cuatro pasos rápidos en el panel interactivo para obtener un esquema claro e imprimible sin subir datos personales.',
        subsections: [
          {
            subheading: 'Pasos 1 y 2: Renta Anual, Venta y Costes Admisibles',
            body: 'Elige la categoría de activo y el ejercicio fiscal UK, e introduce tu renta gravable anual para calcular tu margen de banda básica. Añade precio de venta, compra y costes deducibles: SDLT/LBTT/LTT, honorarios legales o de bróker, comisiones de venta y mejoras de capital permanentes.',
          },
          {
            subheading: 'Pasos 3 y 4: Cronología PRR y Comparativa en Dos Ejercicios',
            body: 'Si vendes una antigua residencia habitual, indica meses totales, residencia efectiva, ausencias permitidas y los 9 meses finales. Después compara vender el 100% ahora frente a repartir participaciones alrededor del 5 de abril o aplazar el intercambio a un año con menor renta.',
          },
        ],
      },
      {
        heading: '3. Ejemplos Prácticos de Decisión',
        intro:
          'En operaciones reales, la combinación de meses de PRR, costes de mejora y fecha de transmisión suele transformar el resultado frente a mirar solo el precio de venta.',
        subsections: [
          {
            subheading: 'Ejemplo A: Antigua Vivienda Habitual Pasada a Buy-to-Let (120 Meses)',
            body: 'Un piso comprado por £240,000, habitado 60 meses y alquilado otros 60 meses que se vende por £420,000 con £30,300 en SDLT, abogados, mejoras y agencia genera £149,700 de ganancia neta antes de exenciones. Con 60 meses de residencia más los 9 meses finales automáticos (69 ÷ 120 = 57,5%), PRR exime £86,078 y deja £63,623 sujetos antes de aplicar la exención anual de £3,000.',
          },
          {
            subheading: 'Ejemplo B: Reparto de ETFs Entre Dos Ejercicios Fiscales',
            body: 'Un inversor con £32,000 de renta y £47,340 de ganancia neta en ETFs que vende todo en un único año aprovecha una sola exención (£3,000) y tributa parte importante al 24%. Repartiendo un 50% antes del 5 de abril y el 50% desde el 6 de abril aplica dos exenciones anuales (£6,000) y aprovecha dos ventanas de banda básica al 18%.',
          },
        ],
      },
      {
        heading: '4. Reglas Clave de Costes Admisibles, PRR y Plazos',
        intro:
          'Conservar facturas fechadas y escrituras es imprescindible al deducir gastos o aplicar exenciones residenciales ante HMRC.',
        subsections: [
          {
            subheading: 'Mejoras de Capital frente a Mantenimiento Ordinario',
            body: 'Solo restan CGT las obras de mejora duraderas (extensiones, conversión de buhardilla, reformas estructurales). Las reparaciones corrientes, pintura o reposición de calderas se deducen de la renta del alquiler, no del CGT.',
          },
          {
            subheading: 'Fecha de Intercambio vs. Escritura y Reglas Anti-Elusión',
            body: 'En inmuebles, la fecha de intercambio incondicional de contratos fija el ejercicio fiscal, mientras el plazo de 60 días corre desde la escritura (completion). En acciones y ETFs, recomprar el mismo activo en 30 días activa la regla de emparejamiento de HMRC.',
          },
        ],
      },
    ],
    faqTitle: 'Preguntas Frecuentes sobre UK CGT y PRR',
    faqs: [
      {
        q: '¿Cuál es la exención anual (AEA) de CGT en Reino Unido para 2025/26 y 2026/27?',
        a: 'Para personas físicas, la Annual Exempt Amount es de £3,000 por ejercicio fiscal. No es acumulable ni trasladable a años posteriores si no se utiliza.',
      },
      {
        q: '¿Cuándo aplican los últimos 9 meses exentos de Private Residence Relief?',
        a: 'Aplican automáticamente únicamente si la propiedad fue en algún momento tu residencia principal real. Un inmueble Buy-to-Let en el que nunca viviste obtiene 0 meses de PRR.',
      },
      {
        q: '¿Se pueden deducir los intereses de la hipoteca o reparaciones del CGT?',
        a: 'No. Para CGT solo deducen comisiones de venta, abogados, SDLT/LBTT/LTT y mejoras de capital. Los intereses y reparaciones ordinarias pertenecen al cálculo del IRPF del alquiler.',
      },
      {
        q: '¿Qué fecha fija el ejercicio fiscal al vender una vivienda en Reino Unido?',
        a: 'La fecha de intercambio incondicional de contratos (exchange date) determina el ejercicio fiscal, aunque el plazo de 60 días para declarar y pagar ante HMRC cuenta desde la escritura final (completion).',
      },
      {
        q: '¿Puedo dividir la venta de una vivienda entre dos ejercicios fiscales?',
        a: 'Una venta única tiene una sola fecha de intercambio y no suele dividirse, salvo ventas de participaciones separadas o planificación previa entre cónyuges.',
      },
    ],
    howToSteps: [
      {
        name: 'Selecciona activo y renta anual',
        text: 'Elige Vivienda, Buy-to-Let o Acciones/ETFs, selecciona el ejercicio fiscal e introduce tu renta anual gravable.',
      },
      {
        name: 'Introduce precios y costes admisibles',
        text: 'Añade precio de venta, compra, SDLT/LBTT/LTT, honorarios legales, mejoras de capital y comisiones de venta.',
      },
      {
        name: 'Ajusta los meses de Private Residence Relief',
        text: 'Para viviendas que fueron residencia habitual, indica meses totales, residencia efectiva, ausencias y los 9 meses finales.',
      },
      {
        name: 'Compara ejercicio actual vs reparto o aplazamiento',
        text: 'Simula vender el 100% este año frente a repartir o aplazar la operación al próximo ejercicio fiscal.',
      },
    ],
  },
  related: {
    title: 'Herramientas relacionadas en bastelar.com',
    subtitle: 'Guías prácticas y simuladores locales sobre fiscalidad inmobiliaria, dividendos y sucesiones en Reino Unido.',
    openTool: 'Abrir guía',
  },
  trust: {
    aboutTitle: 'Sobre bastelar.com y Metodología',
    aboutParagraphs: [
      'bastelar.com es un catálogo editorial y técnico independiente centrado en simuladores prácticos y esquemas de decisión para finanzas personales, vivienda y fiscalidad comparada.',
      'Cada guía se contrasta con los umbrales publicados y la documentación oficial de HMRC para mostrar de forma transparente cada paso del desglose: ganancia bruta, costes admisibles, fracciones PRR y tramos básico y superior.',
      'Todas las herramientas funcionan con privacidad por diseño: la ejecución es determinista y 100% local en tu navegador, sin cuentas de usuario, subida de documentos ni llamadas a servidores externos.',
    ],
    methodologyTitle: 'Nota Metodológica',
    methodologyNote:
      'Los importes mostrados tienen carácter estrictamente orientativo y educativo. Los tipos vigentes, exenciones, particularidades de Escocia/Gales y la elegibilidad de PRR dependen de la situación individual y no constituyen asesoramiento fiscal ni legal vinculante.',
    privacyTitle: 'Política de Privacidad (Ejecución Local Limpia)',
    privacySummary:
      'Esta herramienta funciona 100% en local en tu navegador. No hay redes publicitarias activas, no se instalan cookies de anuncios de terceros ni se almacenan tus cifras en servidores. Nunca introduzcas UTR, NINO, direcciones ni cuentas bancarias.',
    privacyLinkLabel: 'Ver Política de Privacidad completa',
    cookiesTitle: 'Cookies y Almacenamiento Local',
    cookiesSummary:
      'No utilizamos cookies de seguimiento ni publicidad. Solo empleamos claves estrictamente técnicas en el localStorage de tu navegador para recordar tu idioma y conservar tu escenario en este dispositivo.',
    legalTitle: 'Aviso Legal',
    legalSummary:
      'Publicado por Bastelar Digital (bastelar.com). Utilidad informativa independiente sin afiliación con HM Revenue & Customs (HMRC). Responsable y contacto: contacto@bastelar.com.',
    contactTitle: 'Contacto y Derechos de Privacidad',
    contactSummary:
      'Para soporte técnico, sugerencias, correcciones o ejercicio de derechos de privacidad, escribe directamente a:',
    hubLinkLabel: 'Matriz principal (bastelar.com)',
  },
  privacyBanner: {
    title: 'Aviso de Privacidad y Almacenamiento Técnico',
    description:
      'Solo solicitamos consentimiento si hay analítica opcional o tecnologías no esenciales activas. Puedes elegir almacenamiento estrictamente técnico en cualquier momento.',
    acceptAll: 'Aceptar analítica opcional',
    essentialOnly: 'Solo almacenamiento técnico',
  },
  disclaimer:
    'Simulador y guía práctica 100% en local para UK Capital Gains Tax (CGT), Private Residence Relief (PRR), costes admisibles de compra/mejora/venta y comparativa entre ejercicios fiscales en vivienda, buy-to-let e inversiones. Uso exclusivamente educativo y orientativo: no sustituye asesoramiento fiscal, legal ni de HMRC. Nunca introduzcas UTR, NINO, direcciones privadas, cuentas bancarias ni credenciales. Todos los escenarios, notas y enlaces compartidos se ejecutan localmente en tu navegador sin backend ni envíos externos.',
  footer: {
    copyright: 'UkCapGainsCue · Guía canónica en bastelar.com/uk/ukcapgainscue/',
    localMode: 'Motor Determinista 100% Local · Sin Almacenamiento en Servidores',
  },
};
