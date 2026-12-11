import { TranslationSchema } from '../types';

export const es: TranslationSchema = {
  seoTitle: 'UkCapGainsCue — Calculadora CGT Reino Unido, PRR y Costes',
  seoDescription:
    'Calcula el impuesto de ganancias de capital en Reino Unido (UK CGT), Private Residence Relief (PRR), costes admisibles y reparto entre ejercicios fiscales en tu navegador.',
  appName: 'UkCapGainsCue',
  nav: {
    calculator: 'Calculadora',
    prrCosts: 'PRR y Costes',
    timingSplit: 'Comparativa Fiscal',
    taxGuide: 'Guía CGT',
    faq: 'Preguntas',
    printBtn: 'Imprimir Resumen',
  },
  hero: {
    kicker: 'UK Capital Gains Tax · Private Residence Relief · Costes Admisibles · Comparativa Anual',
    h1: 'Calculadora de Ganancias de Capital UK (CGT), PRR y Timing Fiscal',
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
    schematicSubtitle: 'Pipeline de seis pasos ejecutado íntegramente en tu navegador',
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
    title: 'Guía de Capital Gains Tax (UK), PRR y Costes Admisibles',
    subtitle:
      'Reglas esenciales para vivienda residencial, inmuebles Buy-to-Let, carteras de inversión y planificación entre ejercicios.',
    sections: [
      {
        heading: '1. Cómo Influyen la Renta Anual y el Tipo de Activo en el CGT del Reino Unido',
        intro:
          'En Reino Unido, la ganancia gravable se suma encima de tu renta anual imponible del ejercicio fiscal (6 de abril al 5 de abril). El margen libre dentro de la banda básica determina qué parte tributa al tipo reducido y qué parte pasa al tramo superior.',
        subsections: [
          {
            subheading: 'Margen de Banda Básica frente a Tramo Superior',
            body: 'En Inglaterra, Gales e Irlanda del Norte, el mínimo personal es £12,570 y la banda básica alcanza £37,700 adicionales (límite total de £50,270). Si tu renta gravable total es £35,000, dispones de £15,270 de margen básico: esa porción de ganancia tributa al 18% y el exceso por encima de £50,270 tributa al 24%.',
          },
          {
            subheading: 'Vivienda / Buy-to-Let frente a Acciones y ETFs',
            body: 'Aunque los tipos generales son 18% (básico) y 24% (superior) para ambos activos, las obligaciones cambian: los inmuebles residenciales requieren declaración y pago ante HMRC en 60 días desde la escritura (completion) y pueden optar a PRR, mientras que las acciones y ETFs tributan vía Self Assessment y están sujetas a la regla de los 30 días (bed and breakfasting).',
          },
        ],
      },
      {
        heading: '2. Cómo Funciona Private Residence Relief (PRR) en Antiguas Viviendas Alquiladas',
        intro:
          'Cuando vendes una casa que fue tu residencia habitual durante parte de la propiedad y después se alquiló o quedó vacía, PRR exime la proporción de ganancia correspondiente a la ocupación cualificada.',
        subsections: [
          {
            subheading: 'Meses Totales, Residencia Efectiva y los Últimos 9 Meses',
            body: 'La fórmula prorratea la ganancia según (Meses de Residencia Efectiva + Ausencias Permitidas + Periodo Final) ÷ Meses Totales de Propiedad. Si la vivienda fue tu hogar habitual en algún momento, HMRC concede automáticamente exención sobre los últimos 9 meses de tenencia aunque estuviera alquilada.',
          },
          {
            subheading: 'Por Qué Letting Relief Es Muy Restringido',
            body: 'Desde abril de 2020, Letting Relief solo se aplica cuando el propietario convivió físicamente en la vivienda con el inquilino al mismo tiempo. Los periodos en los que te mudaste y alquilaste toda la casa no generan Letting Relief.',
          },
        ],
      },
      {
        heading: '3. Deducción de Costes Admisibles (SDLT, Legales, Mejoras y Venta)',
        intro:
          'Antes de aplicar PRR y la Exención Anual (£3,000 por persona en 2025/26 y 2026/27), se descuentan los costes de adquisición, mejora de capital y transmisión.',
        subsections: [
          {
            subheading: 'Impuestos Iniciales, Abogados y Comisiones',
            body: 'Son deducibles el impuesto inicial de compraventa (SDLT, LBTT en Escocia o LTT en Gales), honorarios de conveyancing en compra y venta, tasaciones y comisiones inmobiliarias o de bróker.',
          },
          {
            subheading: 'Mejoras de Capital frente a Mantenimiento Ordinario',
            body: 'Solo restan CGT las obras de mejora duraderas (extensiones, conversión de buhardilla, reformas estructurales). Las reparaciones corrientes, pintura o reposición de calderas se deducen de la renta del alquiler, no del CGT.',
          },
        ],
      },
      {
        heading: '4. Vender en el Ejercicio Actual o Repartir / Aplazar Entre Ejercicios',
        intro:
          'Como el ejercicio fiscal británico cambia el 6 de abril, planificar la fecha de intercambio de contratos o venta de participaciones puede ahorrar miles de libras.',
        subsections: [
          {
            subheading: 'Aprovechar Dos Exenciones Anuales y Dos Bandas Básicas',
            body: 'En acciones, ETFs o múltiples activos divisibles, vender una parte antes del 5 de abril y otra a partir del 6 de abril permite aprovechar dos exenciones anuales (£3,000 + £3,000) y dos márgenes de banda básica. En un único inmueble, aplazar el intercambio a un año con menor salario o pensión puede bajar parte de la ganancia del 24% al 18%.',
          },
          {
            subheading: 'Factores Prácticos y Reglas Anti-Elusión',
            body: 'Ten presente la regla de 30 días en acciones si recompras el mismo valor, y recuerda que en inmuebles la fecha fiscal relevante es el intercambio incondicional de contratos, no el día de entrega de llaves.',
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
  disclaimer:
    '100% client-side UK Capital Gains Tax (CGT), Private Residence Relief (PRR), allowable purchase/improvement/sale cost & tax-year timing calculator for residential property, buy-to-let, and investments. Educational and planning utility only — not chartered tax adviser, CPA, legal, or HMRC advice; statutory rates, annual exempt amounts, PRR eligibility, and tax-year rules depend on individual circumstances, ownership history, and HMRC guidance. Never enter UTRs, NINOs, personal addresses, bank accounts, or login credentials. All scenarios, notes, and shared links run locally in your browser without a backend or AI API calls.',
  footer: {
    copyright: 'UkCapGainsCue · Utilidad canónica en bastelar.com/uk/capital-gains-tax/',
    localMode: 'Motor Determinista 100% Local · Sin Almacenamiento en Servidores',
  },
};
