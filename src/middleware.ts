import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifySessionToken, AUTH_COOKIE_NAME } from '@/lib/auth';

const MARKDOWN_ROUTER_PATHS = new Set([
  '/terrenos-y-chacras-san-jose',
  '/locales-comerciales-y-galpones-san-jose',
  '/proyectos-y-viviendas-modulares-san-jose',
  '/casas-aptas-para-banco-san-jose',
  '/tasaciones-san-jose-de-mayo',
  '/vender-propiedad-san-jose',
  '/alquilar-mi-propiedad-san-jose',
  '/inmobiliaria-san-jose',
  '/inversiones-inmobiliarias-san-jose',
  '/estadisticas-inmobiliarias-san-jose',
  '/guia-tasacion-inmobiliaria-san-jose',
  '/guia-compra-propiedad-credito-bancario-uruguay',
  '/guia-alquilar-san-jose-garantias-requisitos',
  '/guia-barrios-zonas-san-jose',
  '/guia-comprar-terrenos-chacras-san-jose',
  '/guia-vender-propiedad-san-jose-gastos-irpf-itp',
  '/vender-propiedad-heredada-sucesion-san-jose',
  '/vender-y-tasar-propiedad-libertad-ciudad-del-plata',
]);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const acceptHeader = request.headers.get('accept') || '';

  // 1. Permitir explícitamente rutas de autenticación y assets estáticos
  if (
    pathname.startsWith('/api/auth') ||
    pathname === '/login' ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon') ||
    request.nextUrl.searchParams.get('secret') ===
      (process.env.REVALIDATE_SECRET_TOKEN || 'montano_revalidate_secret_2026')
  ) {
    return NextResponse.next();
  }

  // 2. Content Negotiation para Agentes de IA (Markdown for Agents)
  if (acceptHeader.includes('text/markdown') && !pathname.startsWith('/api/agent/')) {
    const origin = request.nextUrl.origin;
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    let target = '';

    if (normalizedPath === '/') {
      target = `${origin}/llms.txt`;
    } else if (normalizedPath.startsWith('/propiedad/')) {
      const slug = normalizedPath.replace('/propiedad/', '').replace(/\.md$/, '');
      target = `${origin}/api/markdown/propiedad/${slug}`;
    } else if (normalizedPath === '/propiedades-san-jose') {
      target = `${origin}/propiedades/llms.txt`;
    } else if (normalizedPath === '/alquileres-san-jose-de-mayo') {
      target = `${origin}/propiedades/alquiler/llms.txt`;
    } else if (normalizedPath === '/casas-en-venta-san-jose-de-mayo') {
      target = `${origin}/propiedades/venta/llms.txt`;
    } else if (MARKDOWN_ROUTER_PATHS.has(normalizedPath)) {
      target = `${origin}/api/agent/markdown-router?path=${encodeURIComponent(normalizedPath)}`;
    }

    if (target) {
      try {
        const fetchRes = await fetch(target);
        const markdownBody = await fetchRes.text();
        return new NextResponse(markdownBody, {
          status: fetchRes.status,
          headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'x-markdown-tokens': 'true',
            'Access-Control-Allow-Origin': '*',
            'Vary': 'Accept',
            'X-Robots-Tag': 'noindex, follow',
            'Cache-Control': 'public, max-age=3600, s-maxage=86400',
          },
        });
      } catch {
        // Fallback al flujo normal si falla el fetch interno
      }
    } else {
      const knownPrefixes = [
        '/', '/propiedad', '/propiedades', '/alquileres', '/alquilar',
        '/casas-en-venta', '/terrenos-y-chacras', '/terrenos-en-venta',
        '/locales-comerciales', '/proyectos-y-viviendas', '/vender-propiedad',
        '/tasaciones', '/inmobiliaria-san-jose', '/inversiones-inmobiliarias',
        '/casas-aptas', '/guia-compra', '/guia-tasacion', '/guia-alquilar',
        '/guia-barrios', '/guia-comprar', '/guia-vender', '/vender-y-tasar',
        '/estadisticas', '/admin', '/api',
        '/.well-known', '/llms', '/sitemap.xml', '/robots.txt', '/openapi.json',
        '/auth.md', '/google-catalog.xml', '/gracias', '/about',
      ];
      const isKnown = knownPrefixes.some(
        (p) => normalizedPath === p || normalizedPath.startsWith(`${p}/`) || normalizedPath.startsWith(`${p}-`)
      );
      if (!isKnown) {
        const markdown404 = `# 404 Not Found\n\nThe requested resource does not exist on Inmobiliaria Montaño.\n\n- Official LLMs Index: ${origin}/llms.txt\n- Full Knowledge Base: ${origin}/llms-full.txt\n- Property Catalog: ${origin}/propiedades-san-jose\n- XML Sitemap: ${origin}/sitemap.xml\n`;
        return new NextResponse(markdown404, {
          status: 404,
          headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Vary': 'Accept',
            'X-Robots-Tag': 'noindex, follow',
            'Cache-Control': 'no-cache, no-store',
          },
        });
      }
    }
  }

  // 3. Intercepta rutas /admin e /api/admin
  const isAdminPage = pathname.startsWith('/admin');
  const isAdminApi = pathname.startsWith('/api/admin');

  if (isAdminPage || isAdminApi) {
    const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
    const session = token ? await verifySessionToken(token) : null;

    if (!session) {
      if (isAdminApi) {
        return NextResponse.json(
          { success: false, error: 'No autenticado. Por favor inicia sesión.' },
          { status: 401 }
        );
      }
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Restricción de rutas de Super Admin (ej. gestión de usuarios)
    const isSuperadminOnlyPage = pathname.startsWith('/admin/usuarios');
    const isSuperadminOnlyApi = pathname.startsWith('/api/admin/users');

    if ((isSuperadminOnlyPage || isSuperadminOnlyApi) && session.role !== 'superadmin') {
      if (isSuperadminOnlyApi) {
        return NextResponse.json(
          { success: false, error: 'Acceso denegado. Se requiere rol de Super Admin.' },
          { status: 403 }
        );
      }
      return NextResponse.redirect(new URL('/admin', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/',
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
