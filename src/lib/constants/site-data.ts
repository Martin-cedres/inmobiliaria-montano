import type { Property } from '@/types/property';
import { generateObservatoryReport } from '@/utils/marketObservatory';

export const SITE_BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.inmobiliariamontano.uy'
).replace(/\/+$/, '');

export const SITE_NAP = {
  brandName: 'Inmobiliaria Montaño',
  alternateName: 'Inmobiliaria Daniel Montaño',
  director: 'Daniel Montaño',
  directorTitle: 'Director & Asesor Inmobiliario',
  streetAddress: 'Calle 25 de Mayo 338',
  city: 'San José de Mayo',
  department: 'San José',
  postalCode: '80000',
  country: 'Uruguay',
  countryCode: 'UY',
  phoneDisplay: '092 776 715',
  phoneInternational: '+598 92 776 715',
  phoneE164: '+59892776715',
  email: 'contacto@inmobiliariamontano.uy',
  officeHours: 'Lunes a Viernes de 09:00 a 18:00 hs',
  whatsappAvailability: 'Atención directa por WhatsApp todos los días',
  coordinates: {
    lat: -34.3397,
    lng: -56.7136,
  },
} as const;

export const SITE_SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/montanioinmobiliaria/',
  googleMaps: 'https://www.google.com/maps/place/?q=place_id:ChIJgU0vgPl3oZURSNT4x7Lw3fE',
  googleMapsShort: 'https://share.google/6I1gbffV5ZTS5heXV',
  circuloPolicialConvenio: 'https://circulopolicialsj.org.uy/convenios/',
} as const;

export const SITE_COMMERCIAL_DATA = {
  guarantees: [
    'ANDA',
    'CGN (Contaduría General de la Nación)',
    'Porto Seguro',
    'SURA',
    'Mapfre',
    'Santander',
    'FIDECIU',
  ],
  banks: ['BHU', 'BROU', 'Santander', 'Itaú', 'BBVA', 'Scotiabank'],
  appraisalTurnaround: '24 a 48 horas hábiles',
  circuloPolicialDiscount:
    '10% OFF en honorarios de alquiler para socios del Círculo Policial de San José',
  notarialNote:
    'Escribana de confianza del equipo o escribano a elección del cliente',
} as const;

export const GEO_GUIDES = [
  {
    slug: 'guia-tasacion-inmobiliaria-san-jose',
    path: '/guia-tasacion-inmobiliaria-san-jose',
    title: 'Guía de Tasaciones Inmobiliarias en San José',
    shortTitle: 'Guía de Tasaciones',
    summary:
      'Cómo se calcula el valor real comparando ventas de la zona (Análisis Comparativo de Mercado), documentación necesaria y diferencias con el valor catastral.',
  },
  {
    slug: 'guia-compra-propiedad-credito-bancario-uruguay',
    path: '/guia-compra-propiedad-credito-bancario-uruguay',
    title: 'Guía de Compra con Crédito Bancario en Uruguay',
    shortTitle: 'Guía de Crédito Bancario',
    summary:
      'Qué significa que una casa sea apta para banco, financiación habitual, plazos de trámite y gastos reales de compraventa.',
  },
  {
    slug: 'guia-alquilar-san-jose-garantias-requisitos',
    path: '/guia-alquilar-san-jose-garantias-requisitos',
    title: 'Guía para Alquilar en San José: Garantías y Requisitos',
    shortTitle: 'Guía de Alquileres y Garantías',
    summary:
      'Comparativa de garantías (ANDA, CGN, Porto, SURA, BHU y LUC), reparto de gastos y convenio Círculo Policial 10% OFF.',
  },
  {
    slug: 'guia-barrios-zonas-san-jose',
    path: '/guia-barrios-zonas-san-jose',
    title: 'Guía de Barrios y Localidades en San José',
    shortTitle: 'Guía de Barrios y Zonas',
    summary:
      'Perfil de los barrios de San José de Mayo y las localidades del departamento para vivir, alquilar o invertir.',
  },
  {
    slug: 'guia-comprar-terrenos-chacras-san-jose',
    path: '/guia-comprar-terrenos-chacras-san-jose',
    title: 'Guía para Comprar Terrenos y Chacras en San José',
    shortTitle: 'Guía de Terrenos y Chacras',
    summary:
      'Servicios esenciales, Índice CONEAT, aguadas, documentación catastral y costos al comprar tierra en Uruguay.',
  },
  {
    slug: 'guia-vender-propiedad-san-jose-gastos-irpf-itp',
    path: '/guia-vender-propiedad-san-jose-gastos-irpf-itp',
    title: 'Guía de Gastos al Vender una Propiedad: ITP, IRPF y Calculadora',
    shortTitle: 'Guía de Gastos al Vender',
    summary:
      'Calculadora interactiva de ITP (2% catastral), IRPF (1,8% ficto vs 12% real), exoneración por vivienda permanente y dueño directo vs inmobiliaria.',
  },
] as const;

export interface MarketReferenceRow {
  id: string;
  label: string;
  reference: string;
  detail: string;
  href: string;
  linkLabel: string;
  activeCount?: number;
}

function formatAmount(amount: number, currency: 'USD' | 'UYU'): string {
  const prefix = currency === 'USD' ? 'USD ' : '$U ';
  return `${prefix}${Math.round(amount).toLocaleString('es-UY')}`;
}

function getVisiblePriceRange(
  items: Property[],
  currency: 'USD' | 'UYU',
  suffix: string = ''
): string | null {
  const amounts = items
    .filter(
      (p) =>
        p.price?.currency === currency &&
        p.price?.amount > 0 &&
        p.price?.priceMode !== 'consultar' &&
        p.price?.priceMode !== 'reservado' &&
        p.price?.priceMode !== 'oculto'
    )
    .map((p) => p.price.amount)
    .sort((a, b) => a - b);

  if (amounts.length === 0) return null;
  if (amounts.length === 1) {
    return `${formatAmount(amounts[0], currency)}${suffix} (ref. cartera activa)`;
  }
  const min = amounts[0];
  const max = amounts[amounts.length - 1];
  if (min === max) {
    return `${formatAmount(min, currency)}${suffix}`;
  }
  return `${formatAmount(min, currency)} a ${formatAmount(max, currency)}${suffix}`;
}

/**
 * Construye filas de referencia 100% derivadas del inventario real (sin precios inventados).
 */
export function buildMarketReferenceRows(properties: Property[]): MarketReferenceRow[] {
  const activeProps = properties.filter(
    (p) =>
      p.status !== 'retirada' &&
      p.status !== 'inactiva' &&
      p.operation !== 'busqueda' &&
      p.operation !== 'ninguna'
  );

  // Invocamos el observatorio para reutilizar la misma lógica de agrupación/auditoría
  const report = generateObservatoryReport(properties);

  const housesSale = activeProps.filter(
    (p) => p.category === 'casa' && p.operation === 'venta'
  );
  const rentals = activeProps.filter((p) => p.operation === 'alquiler');
  const bankEligible = activeProps.filter(
    (p) =>
      p.operation === 'venta' &&
      Boolean(p.legalCertainties?.bankCreditEligible ?? p.features?.bankCreditEligible)
  );
  const landAndChacras = activeProps.filter(
    (p) => p.category === 'terreno' || p.category === 'chacra'
  );
  const commercialAndWarehouses = activeProps.filter(
    (p) => p.category === 'local' || p.category === 'deposito'
  );
  const modularAndProjects = activeProps.filter(
    (p) => p.category === 'modulo' || p.category === 'proyecto'
  );

  const housesRange = getVisiblePriceRange(housesSale, 'USD');
  const rentalsRangeUyu = getVisiblePriceRange(rentals, 'UYU', ' / mes');
  const rentalsRangeUsd = getVisiblePriceRange(rentals, 'USD', ' / mes');
  const landRange = getVisiblePriceRange(landAndChacras, 'USD');
  const commercialRange = getVisiblePriceRange(commercialAndWarehouses, 'USD');
  const modularRange = getVisiblePriceRange(modularAndProjects, 'USD');

  const rentalReference = rentalsRangeUyu
    ? rentalsRangeUyu
    : rentalsRangeUsd
      ? rentalsRangeUsd
      : 'Según tipo y ubicación (consultar cartera activa)';

  const bankGroupMedian = report.groups.find(
    (g) => g.category === 'casa' && g.operation === 'venta' && g.currency === 'USD' && g.priceStats
  )?.priceStats?.median;

  const bankReference =
    bankEligible.length > 0
      ? getVisiblePriceRange(bankEligible, 'USD') ||
        'Según ubicación y metraje (consultar cartera activa)'
      : bankGroupMedian
        ? `Casas USD desde ref. mediana ${formatAmount(bankGroupMedian, 'USD')} (consultar aptitud)`
        : 'Según ubicación y metraje (consultar cartera activa)';

  return [
    {
      id: 'casas-venta',
      label: 'Casas en Venta',
      reference: housesRange || 'Según ubicación y metraje (consultar cartera activa)',
      detail: `Centro, Molino, Arriaga, Parque Rodó y todo el departamento. ${SITE_COMMERCIAL_DATA.notarialNote}.`,
      href: '/casas-en-venta-san-jose-de-mayo',
      linkLabel: 'Ver casas',
      activeCount: housesSale.length,
    },
    {
      id: 'alquileres',
      label: 'Alquileres Garantizados',
      reference: rentalReference,
      detail: `Garantías: ${SITE_COMMERCIAL_DATA.guarantees.join(', ')}. ${SITE_COMMERCIAL_DATA.circuloPolicialDiscount}.`,
      href: '/alquileres-san-jose-de-mayo',
      linkLabel: 'Ver alquileres',
      activeCount: rentals.length,
    },
    {
      id: 'aptas-banco',
      label: 'Aptas para Crédito Bancario',
      reference: bankReference,
      detail: `Operaciones compatibles con ${SITE_COMMERCIAL_DATA.banks.join(', ')} (planos y títulos revisados).`,
      href: '/casas-aptas-para-banco-san-jose',
      linkLabel: 'Ver aptas banco',
      activeCount: bankEligible.length,
    },
    {
      id: 'terrenos-chacras',
      label: 'Terrenos, Solares y Chacras',
      reference: landRange || 'Según ubicación y metraje (consultar cartera activa)',
      detail: 'San José de Mayo, Libertad, Ruta 1, Ruta 3 y zonas rurales con asesoramiento de padrón y CONEAT.',
      href: '/terrenos-y-chacras-san-jose',
      linkLabel: 'Ver terrenos',
      activeCount: landAndChacras.length,
    },
    {
      id: 'locales-galpones',
      label: 'Locales Comerciales y Galpones',
      reference: commercialRange || 'Según ubicación y metraje (consultar cartera activa)',
      detail: 'Ejes comerciales céntricos y accesos logísticos en Rutas 3 y 11 para venta o alquiler.',
      href: '/locales-comerciales-y-galpones-san-jose',
      linkLabel: 'Ver locales',
      activeCount: commercialAndWarehouses.length,
    },
    {
      id: 'proyectos-modulos',
      label: 'Proyectos y Viviendas Modulares',
      reference: modularRange || 'Según modelo y configuración (consultar cartera activa)',
      detail: 'Proyectos de obra y viviendas modulares con asesoramiento técnico y entrega coordinada.',
      href: '/proyectos-y-viviendas-modulares-san-jose',
      linkLabel: 'Ver proyectos',
      activeCount: modularAndProjects.length,
    },
    {
      id: 'tasaciones',
      label: 'Tasaciones Profesionales de Mercado',
      reference: `Entrega en ${SITE_COMMERCIAL_DATA.appraisalTurnaround}`,
      detail: 'Sin costo para propietarios que comercializan con la firma. Atención directa de Daniel Montaño.',
      href: '/tasaciones-san-jose-de-mayo',
      linkLabel: 'Pedir tasación',
    },
  ];
}
