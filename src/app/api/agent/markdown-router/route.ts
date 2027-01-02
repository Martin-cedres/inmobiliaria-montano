import { NextRequest } from 'next/server';
import { getAllProperties } from '@/lib/propertiesStore';
import type { Property } from '@/types/property';
import { SAN_JOSE_LOCATIONS } from '@/data/locations';
import {
  SITE_BASE_URL,
  SITE_NAP,
  SITE_SOCIAL_LINKS,
  SITE_COMMERCIAL_DATA,
  GEO_GUIDES,
  buildMarketReferenceRows,
} from '@/lib/constants/site-data';

export const revalidate = 3600;

interface RouteConfig {
  title: string;
  answerFirst: string;
  filter?: (p: Property) => boolean;
  extraTable?: string;
}

function formatPrice(p: Property): string {
  if (p.price.priceMode === 'consultar' || p.price.amount === 0) return 'A consultar';
  if (p.price.priceMode === 'reservado') return 'Precio reservado';
  const curr = p.price.currency === 'USD' ? 'USD' : '$U';
  const period = p.operation === 'alquiler' && p.price.period && p.price.period !== 'total'
    ? ` / ${p.price.period}`
    : '';
  return `${curr} ${p.price.amount.toLocaleString('es-UY')}${period}`;
}

function renderPropertiesList(items: Property[]): string {
  if (items.length === 0) {
    return '_Sin publicaciones activas en este instante. Consultá disponibilidad directa al 092 776 715._\n';
  }
  const rows = items.slice(0, 25).map(
    (p) =>
      `| ${p.codeRef} | ${p.title.replace(/\|/g, '-')} | ${p.status} | ${formatPrice(p)} | ${SITE_BASE_URL}/propiedad/${p.slug}.md |`
  );
  return [
    '| Ref. | Título | Estado | Precio | Ficha Markdown |',
    '| :--- | :--- | :--- | :--- | :--- |',
    ...rows,
    '',
  ].join('\n');
}

const ROUTE_CONFIGS: Record<string, RouteConfig> = {
  '/terrenos-y-chacras-san-jose': {
    title: 'Terrenos, Solares y Chacras en San José',
    answerFirst:
      'Inmobiliaria Montaño comercializa terrenos urbanos, solares nivelados y chacras productivas o residenciales en San José de Mayo, Libertad, rutas nacionales 1, 3, 11 y 45. Cada fracción se analiza con padrón, plano de mensura y servicios disponibles (UTE, OSE, caminería e Índice CONEAT cuando corresponde).',
    filter: (p) => p.category === 'terreno' || p.category === 'chacra',
  },
  '/locales-comerciales-y-galpones-san-jose': {
    title: 'Locales Comerciales, Depósitos y Galpones en San José',
    answerFirst:
      'Cartera de locales comerciales céntricos, depósitos logísticos y galpones en venta o alquiler en San José de Mayo y ejes de Rutas 3 y 11. Asesoramiento comercial y notarial directo con Daniel Montaño.',
    filter: (p) => p.category === 'local' || p.category === 'deposito',
  },
  '/proyectos-y-viviendas-modulares-san-jose': {
    title: 'Proyectos y Viviendas Modulares en San José',
    answerFirst:
      'Proyectos inmobiliarios y módulos habitacionales con asesoramiento directo de Inmobiliaria Montaño en San José de Mayo. Consultá plazos de entrega, modelos y opciones de financiación según la cartera activa.',
    filter: (p) => p.category === 'modulo' || p.category === 'proyecto',
  },
  '/casas-aptas-para-banco-san-jose': {
    title: 'Casas Aptas para Crédito Bancario (BHU / BROU / Privados) en San José',
    answerFirst: `Casas verificadas en San José de Mayo y el departamento calificables para préstamo hipotecario en ${SITE_COMMERCIAL_DATA.banks.join(', ')}. Revisión documental de planos, BPS y títulos antes de avanzar.`,
    filter: (p) =>
      p.operation === 'venta' &&
      Boolean(p.legalCertainties?.bankCreditEligible ?? p.features?.bankCreditEligible),
  },
  '/tasaciones-san-jose-de-mayo': {
    title: 'Tasaciones Inmobiliarias en San José de Mayo',
    answerFirst: `Daniel Montaño realiza tasaciones profesionales de casas, apartamentos, terrenos, chacras y locales en todo San José con entrega en ${SITE_COMMERCIAL_DATA.appraisalTurnaround}, basadas en Análisis Comparativo de Mercado (ACM). Sin costo para propietarios que comercializan con la firma.`,
  },
  '/vender-propiedad-san-jose': {
    title: 'Vender mi Propiedad en San José',
    answerFirst: `Publicá tu casa, apartamento, terreno, chacra o local con ${SITE_NAP.brandName}. Tasación real de mercado (comparando ventas reales de la zona) en ${SITE_COMMERCIAL_DATA.appraisalTurnaround}, difusión digital, compradores activos en espera y ${SITE_COMMERCIAL_DATA.notarialNote.toLowerCase()}.`,
  },
  '/alquilar-mi-propiedad-san-jose': {
    title: 'Alquilar y Administrar mi Propiedad en San José',
    answerFirst: `Administración integral de alquileres en San José de Mayo con selección de inquilinos, inventario fotográfico y garantías ${SITE_COMMERCIAL_DATA.guarantees.join(', ')}. ${SITE_COMMERCIAL_DATA.circuloPolicialDiscount}.`,
  },
  '/inmobiliaria-san-jose': {
    title: 'Inmobiliaria en el Departamento de San José',
    answerFirst: `${SITE_NAP.brandName} atiende desde ${SITE_NAP.streetAddress}, ${SITE_NAP.city}, cubriendo las principales localidades del departamento: Libertad, Ciudad del Plata, Ecilda Paullier, Rodríguez, Rafael Perazza, Kiyú y Boca del Cufré.`,
    extraTable: [
      '| Localidad | CP | Tipo | Rutas principales |',
      '| :--- | :--- | :--- | :--- |',
      ...SAN_JOSE_LOCATIONS.map(
        (l) => `| ${l.name} | ${l.postalCode} | ${l.zoneType} | ${l.mainRoutes.join(', ')} |`
      ),
      '',
    ].join('\n'),
  },
  '/inversiones-inmobiliarias-san-jose': {
    title: 'Inversiones Inmobiliarias en San José',
    answerFirst:
      'Oportunidades de inversión, renta inmediata, reciclaje y suelo en San José de Mayo y eje de Ruta 1, con asesoramiento local directo de Daniel Montaño y análisis comparativo real.',
    filter: (p) => p.operation === 'venta' && p.status !== 'vendido',
  },
  '/estadisticas-inmobiliarias-san-jose': {
    title: 'Precios y Valores Inmobiliarios en San José',
    answerFirst:
      'Resumen de rangos de referencia reales calculados exclusivamente sobre la cartera verificada de Inmobiliaria Montaño en San José de Mayo y localidades del departamento.',
  },
  '/guia-tasacion-inmobiliaria-san-jose': {
    title: 'Guía de Tasaciones Inmobiliarias en San José',
    answerFirst: `Una tasación profesional en San José determina el valor real de mercado mediante Análisis Comparativo de Mercado (ACM), diferenciándolo del precio de publicación y del valor catastral. ${SITE_NAP.director} entrega el informe en ${SITE_COMMERCIAL_DATA.appraisalTurnaround}.`,
    extraTable: [
      '| Concepto | Cómo se determina | Uso principal |',
      '| :--- | :--- | :--- |',
      '| Valor de tasación (ACM) | Operaciones reales comparables, estado y documentación | Fijar precio realista y negociar |',
      '| Precio de publicación | Expectativa del propietario más margen | Publicación inicial en portales |',
      '| Valor catastral | Aforo oficial para impuestos | Base de Contribución e ITP (2%) |',
      '',
    ].join('\n'),
  },
  '/guia-compra-propiedad-credito-bancario-uruguay': {
    title: 'Guía de Compra de Propiedades con Crédito Bancario en Uruguay',
    answerFirst: `Los bancos en Uruguay (${SITE_COMMERCIAL_DATA.banks.join(', ')}) financian habitualmente entre el 70% y el 80% del menor valor entre precio y tasación pericial. El trámite demora entre 45 y 75 días hábiles y conviene prever 8% a 10% extra para gastos de compraventa.`,
    extraTable: [
      '| Concepto de gasto | Referencia habitual en Uruguay |',
      '| :--- | :--- |',
      '| ITP (Impuesto a las Trasmisiones Patrimoniales) | 2% sobre valor catastral |',
      '| Honorarios de Escribano | ~3% + IVA |',
      '| Comisión Inmobiliaria | 3% + IVA |',
      '| Tasación bancaria | ~15 a 25 UR (según entidad) |',
      '',
    ].join('\n'),
  },
  '/guia-alquilar-san-jose-garantias-requisitos': {
    title: 'Guía para Alquilar en San José de Mayo: Garantías, Costos y Requisitos',
    answerFirst: `Para alquilar en San José de Mayo podés usar ${SITE_COMMERCIAL_DATA.guarantees.join(', ')}, depósito en BHU (5 meses vivienda) o régimen sin garantía LUC (Ley 19.889) con acuerdo de partes. ${SITE_COMMERCIAL_DATA.circuloPolicialDiscount}.`,
    extraTable: [
      '| Gasto | Quién lo paga habitualmente |',
      '| :--- | :--- |',
      '| Alquiler mensual, UTE, OSE, Internet | Inquilino |',
      '| Tributos domiciliarios y gastos comunes | Inquilino |',
      '| Contribución Inmobiliaria e Impuesto de Primaria | Propietario |',
      '| Reparaciones estructurales | Propietario |',
      '',
    ].join('\n'),
  },
  '/guia-barrios-zonas-san-jose': {
    title: 'Guía de Barrios y Localidades para Vivir o Invertir en San José',
    answerFirst:
      'En San José de Mayo destacan el Centro (servicios y comercios), Barrio Molino, Plaza Arriaga, Parque Rodó / Prado (entorno residencial verde) y Arroyo Mallada (zona en crecimiento). En el departamento sobresalen Libertad, Ciudad del Plata, Ecilda Paullier, Rodríguez, Kiyú y Boca del Cufré.',
    extraTable: [
      '| Localidad | CP | Rutas | Tipo de zona |',
      '| :--- | :--- | :--- | :--- |',
      ...SAN_JOSE_LOCATIONS.slice(0, 8).map(
        (l) => `| ${l.name} | ${l.postalCode} | ${l.mainRoutes.join(', ')} | ${l.zoneType} |`
      ),
      '',
    ].join('\n'),
  },
  '/guia-comprar-terrenos-chacras-san-jose': {
    title: 'Guía para Comprar Terrenos, Solares y Chacras en San José',
    answerFirst:
      'Al comprar un terreno, solar o chacra en San José conviene verificar padrón, plano de mensura inscripto en Catastro, Contribución Inmobiliaria, Primaria, servicios (UTE, OSE, saneamiento o aguadas) e Índice CONEAT cuando se trata de inmuebles rurales.',
    extraTable: [
      '| Tipo de inmueble | Aspecto clave a revisar | Accesos habituales |',
      '| :--- | :--- | :--- |',
      '| Solar urbano | OSE, UTE, saneamiento, alineación y retiro | San José de Mayo, Libertad |',
      '| Fracción suburbana | Caminería, agua, luz y zonificación | Arroyo Mallada, bypass Rutas 3 y 11 |',
      '| Chacra / Campo | Índice CONEAT, aguadas, alambrados y acceso pesado | Rutas 1, 3, 11 y 45 |',
      '',
    ].join('\n'),
  },
  '/guia-vender-propiedad-san-jose-gastos-irpf-itp': {
    title: 'Gastos al Vender una Casa en Uruguay y San José: ITP, IRPF y Calculadora',
    answerFirst:
      'Al vender una propiedad en Uruguay, el vendedor afronta ITP (2% sobre valor catastral), IRPF por incrementos patrimoniales (1,8% ficto si la compra fue anterior al 1/7/2007 o 12% sobre la ganancia neta real si fue posterior) y honorarios inmobiliarios habituales (3% + IVA, únicamente al escriturar). El cálculo exacto debe confirmarlo el escribano actuante.',
    extraTable: [
      '| Concepto | Alícuota / Base | Nota |',
      '| :--- | :--- | :--- |',
      '| ITP vendedor | 2% s/ valor catastral | Retenido por escribano al escriturar |',
      '| IRPF ficto (pre 1/7/2007) | 1,8% efectivo (12% × 15%) | Sobre mayor entre precio y catastro |',
      '| IRPF real (desde 1/7/2007) | 12% s/ ganancia neta | Precio menos costo UI, ITP y mejoras BPS |',
      '| Honorarios inmobiliarios | 3% + IVA (3,66%) | Solo al concretar y escriturar |',
      '',
    ].join('\n'),
  },
  '/vender-propiedad-heredada-sucesion-san-jose': {
    title: 'Vender una Propiedad Heredada o en Sucesión en San José',
    answerFirst: `Inmobiliaria Montaño acompaña a familias y herederos en San José con tasación real e imparcial (Análisis Comparativo de Mercado: comparando ventas reales de la zona) en ${SITE_COMMERCIAL_DATA.appraisalTurnaround} y coordinación notarial flexible (${SITE_COMMERCIAL_DATA.notarialNote.toLowerCase()}). En Uruguay, el IRPF de un inmueble heredado se calcula según la fecha y valor en que lo compró originalmente el causante.`,
    extraTable: [
      '| Situación | ¿Se puede publicar? | Cómo avanzar |',
      '| :--- | :--- | :--- |',
      '| Sucesión finalizada | Sí, inmediata | Contado o crédito bancario según planos/BPS |',
      '| Sucesión en trámite | Sí, con plazo | Reserva condicionada o tracto abreviado |',
      '| Varios herederos | Primero tasación | Informe comparativo de ventas reales para acordar precio |',
      '',
    ].join('\n'),
  },
  '/vender-y-tasar-propiedad-libertad-ciudad-del-plata': {
    title: 'Vender o Tasar tu Propiedad en Libertad, Ciudad del Plata y Kiyú (Ruta 1)',
    answerFirst: `Atendemos captaciones y tasaciones reales de mercado (comparando ventas reales de la zona) en ${SITE_COMMERCIAL_DATA.appraisalTurnaround} sin costo inicial al vender en todo el corredor Ruta 1 de San José: Libertad, Ciudad del Plata, Kiyú, Rafael Perazza, Puntas de Valdez y Ecilda Paullier.`,
    extraTable: [
      '| Localidad | CP | Tipologías demandadas |',
      '| :--- | :--- | :--- |',
      '| Libertad | 80100 | Casas 2–3 dormitorios, solares urbanos, galpones |',
      '| Ciudad del Plata | 80500 | Vivienda permanente, locales sobre Ruta 1 |',
      '| Kiyú | 80102 | Casas de descanso/permanentes, terrenos |',
      '| Rafael Perazza | 80101 | Casas con terreno amplio, chacras cercanas |',
      '| Puntas de Valdez | 80104 | Chacras, fracciones rurales y viviendas |',
      '| Ecilda Paullier | 80200 | Casas, terrenos y fracciones agropecuarias |',
      '',
    ].join('\n'),
  },
};

export async function GET(request: NextRequest) {
  const rawPath = (request.nextUrl.searchParams.get('path') || '/').replace(/\/+$/, '') || '/';
  const config = ROUTE_CONFIGS[rawPath];

  if (!config) {
    const notFoundMd = `# 404 Not Found\n\nNo existe una vista Markdown para \`${rawPath}\`.\n\n- Índice principal: ${SITE_BASE_URL}/llms.txt\n- Base completa: ${SITE_BASE_URL}/llms-full.txt\n- Sitemap XML: ${SITE_BASE_URL}/sitemap.xml\n`;
    return new Response(notFoundMd, {
      status: 404,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Vary': 'Accept',
        'Access-Control-Allow-Origin': '*',
        'X-Robots-Tag': 'noindex, follow',
      },
    });
  }

  const allProperties = await getAllProperties();
  const validProperties = allProperties.filter(
    (p) => p.status !== 'retirada' && p.status !== 'inactiva'
  );

  const sections: string[] = [
    `# ${config.title}`,
    `> ${config.answerFirst}`,
    '',
    `- **URL Canónica:** ${SITE_BASE_URL}${rawPath}`,
    `- **Inmobiliaria:** ${SITE_NAP.brandName} (${SITE_NAP.director})`,
    `- **Dirección:** ${SITE_NAP.streetAddress}, ${SITE_NAP.city}, ${SITE_NAP.department}, ${SITE_NAP.country} (CP ${SITE_NAP.postalCode})`,
    `- **Teléfono / WhatsApp:** ${SITE_NAP.phoneInternational} (${SITE_NAP.phoneDisplay})`,
    `- **Horario:** ${SITE_NAP.officeHours}`,
    `- **Correo:** ${SITE_NAP.email}`,
    `- **Google Maps:** ${SITE_SOCIAL_LINKS.googleMaps}`,
    `- **Facebook:** ${SITE_SOCIAL_LINKS.facebook}`,
    '',
  ];

  if (config.extraTable) {
    sections.push('## Tabla de Referencia');
    sections.push(config.extraTable);
  }

  if (rawPath === '/estadisticas-inmobiliarias-san-jose') {
    const marketRows = buildMarketReferenceRows(validProperties);
    sections.push('## Resumen de Mercado Derivado del Inventario Real');
    sections.push('| Categoría / Servicio | Referencia actual | Detalle | URL |');
    sections.push('| :--- | :--- | :--- | :--- |');
    for (const row of marketRows) {
      sections.push(`| ${row.label} | ${row.reference} | ${row.detail} | ${SITE_BASE_URL}${row.href} |`);
    }
    sections.push('');
  }

  if (config.filter) {
    const matched = validProperties.filter(config.filter);
    sections.push(`## Cartera Activa (${matched.length} registros)`);
    sections.push(renderPropertiesList(matched));
  }

  sections.push('## Guías Relacionadas');
  for (const g of GEO_GUIDES) {
    sections.push(`- [${g.title}](${SITE_BASE_URL}${g.path}): ${g.summary}`);
  }
  sections.push('');
  sections.push(`- **Índice LLMs:** ${SITE_BASE_URL}/llms.txt`);
  sections.push(`- **Base Completa:** ${SITE_BASE_URL}/llms-full.txt`);

  return new Response(sections.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=3600',
      'Vary': 'Accept',
      'x-markdown-tokens': 'true',
      'Access-Control-Allow-Origin': '*',
      'X-Robots-Tag': 'noindex, follow',
    },
  });
}
