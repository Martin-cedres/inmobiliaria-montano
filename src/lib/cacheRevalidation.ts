import { revalidatePath, revalidateTag } from 'next/cache';

const CATALOG_AND_FEED_PATHS = [
  '/',
  '/admin',
  '/propiedades-san-jose',
  '/casas-en-venta-san-jose-de-mayo',
  '/casas-aptas-para-banco-san-jose',
  '/alquileres-san-jose-de-mayo',
  '/terrenos-y-chacras-san-jose',
  '/proyectos-y-viviendas-modulares-san-jose',
  '/locales-comerciales-y-galpones-san-jose',
  '/inversiones-inmobiliarias-san-jose',
  '/casas-en-venta-libertad',
  '/terrenos-en-venta-libertad',
  '/estadisticas-inmobiliarias-san-jose',
  '/inmobiliaria-san-jose',
  '/sitemap.xml',
  '/google-catalog.xml',
  '/api/feeds/google-catalog.xml',
  '/api/feeds/google-catalog.json',
  '/llms.txt',
  '/llms-full.txt',
  '/propiedades/llms.txt',
  '/propiedades/venta/llms.txt',
  '/propiedades/alquiler/llms.txt',
] as const;

/**
 * Invalida la caché perimetral (Data Cache y Full Route Cache) de todas las
 * vistas de catálogo, feeds y fichas específicas tras altas, ediciones o bajas.
 */
export function revalidatePropertyCatalog(slugs: Array<string | undefined | null> = []): void {
  revalidateTag('properties', { expire: 0 });

  for (const path of CATALOG_AND_FEED_PATHS) {
    revalidatePath(path);
  }

  const uniqueSlugs = new Set(
    slugs.map((s) => (s || '').trim()).filter(Boolean)
  );

  for (const slug of uniqueSlugs) {
    revalidateTag(`property-${slug}`, { expire: 0 });
    revalidatePath(`/propiedad/${slug}`);
    revalidatePath(`/api/markdown/propiedad/${slug}`);
  }
}
