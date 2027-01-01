import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [384, 480, 640, 750, 828, 1080, 1200],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
      },
      {
        protocol: 'https',
        hostname: 'inmobiliariamontano.uy',
      },
      {
        protocol: 'https',
        hostname: 'www.inmobiliariamontano.uy',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/alquileres-san-jose',
        destination: '/alquileres-san-jose-de-mayo',
        permanent: true,
      },
      {
        source: '/casas-en-venta-san-jose',
        destination: '/casas-en-venta-san-jose-de-mayo',
        permanent: true,
      },
      {
        source: '/tasaciones-san-jose',
        destination: '/tasaciones-san-jose-de-mayo',
        permanent: true,
      },
      {
        source: '/inmobiliaria-san-jose-de-mayo',
        destination: '/inmobiliaria-san-jose',
        permanent: true,
      },
      {
        source: '/propiedades-san-jose-de-mayo',
        destination: '/propiedades-san-jose',
        permanent: true,
      },
      {
        source: '/propiedad/venta-casa-2-dormitorios-centro-san-jose-mon751',
        destination: '/propiedad/se-precisan-propiedades-para-la-venta-san-jose-de-mayo-mon751',
        permanent: true,
      },
      {
        source: '/propiedad/alquiler-casa-3-dormitorios-zona-molino-san-jose-mon878',
        destination: '/propiedades-san-jose',
        permanent: true,
      },
      {
        source: '/propiedad/venta-local-comercial-250m2-sarandi-716-san-jose-mon974',
        destination: '/propiedades-san-jose',
        permanent: true,
      },
      {
        source: '/about',
        destination: '/inmobiliaria-san-jose',
        permanent: true,
      },
      {
        source: '/propiedad/venta-propiedad-venta-de-local-y-edificio-historico-en-zona-centrica-sarandi-716-san-jose-de-mayo-san-jose-mon974',
        destination: '/propiedades-san-jose',
        permanent: true,
      },
      {
        source: '/propiedad/venta-casa-3-dormitorios-centro-san-jose-mon832',
        destination: '/casas-en-venta-san-jose-de-mayo',
        permanent: true,
      },
      {
        source: '/propiedad/venta-casa-3-dormitorios-centro-san-jose-mon435',
        destination: '/casas-en-venta-san-jose-de-mayo',
        permanent: true,
      },
      {
        source: '/propiedad/venta-casa-3-dormitorios-centro-san-jose-mon435.md',
        destination: '/propiedades/venta/llms.txt',
        permanent: true,
      },
      {
        source: '/propiedad/venta-casa-3-dormitorios-barrio-molino-san-jose-mon344',
        destination: '/casas-en-venta-san-jose-de-mayo',
        permanent: true,
      },
      {
        source: '/propiedad/se-precisan-propiedades-para-alquilar-san-jose-de-mayo-mon752',
        destination: '/alquilar-mi-propiedad-san-jose',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/propiedad/:slug.md',
        destination: '/api/markdown/propiedad/:slug',
      },
      {
        source: '/.well-known/api-catalog',
        destination: '/api/well-known/api-catalog',
      },
      {
        source: '/.well-known/ai-catalog.json',
        destination: '/api/well-known/ai-catalog',
      },
      {
        source: '/.well-known/mcp/server-card.json',
        destination: '/api/well-known/mcp-server-card',
      },
      {
        source: '/.well-known/agent-skills/index.json',
        destination: '/api/well-known/agent-skills',
      },
      {
        source: '/.well-known/openid-configuration',
        destination: '/api/well-known/openid-configuration',
      },
      {
        source: '/.well-known/oauth-authorization-server',
        destination: '/api/well-known/oauth-authorization-server',
      },
      {
        source: '/.well-known/oauth-protected-resource',
        destination: '/api/well-known/oauth-protected-resource',
      },
      {
        source: '/auth.md',
        destination: '/api/well-known/auth-md',
      },
      {
        source: '/.well-known/poppy.json',
        destination: '/api/well-known/poppy',
      },
      {
        source: '/openapi.json',
        destination: '/api/openapi',
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Link',
            value:
              '</llms.txt>; rel="alternate"; type="text/markdown", </llms-full.txt>; rel="alternate"; type="text/markdown", </.well-known/ai-catalog.json>; rel="service-desc", </.well-known/api-catalog>; rel="api-catalog", </.well-known/mcp/server-card.json>; rel="service-desc", </.well-known/poppy.json>; rel="service-desc", </openapi.json>; rel="service-desc"',
          },
          {
            key: 'Vary',
            value: 'Accept',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self)',
          },
        ],
      },
      {
        source: '/.well-known/(.*)',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, OPTIONS',
          },
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/propiedad/:slug.md',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
      },
      {
        source: '/api/markdown/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
      },
      {
        source: '/api/agent/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
      },
      {
        source: '/llms.txt',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
      },
      {
        source: '/llms-full.txt',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
      },
      {
        source: '/propiedades/llms.txt',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
      },
      {
        source: '/propiedades/:operation/llms.txt',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
      },
      {
        source: '/auth.md',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
      },
      {
        source: '/openapi.json',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
      },
    ];
  },
};

export default nextConfig;
