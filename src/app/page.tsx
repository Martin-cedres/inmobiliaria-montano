import React from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { HeroSearch } from '@/components/HeroSearch';
import { CatalogSection } from '@/components/CatalogSection';
import { OwnerCaptureBanner } from '@/components/OwnerCaptureBanner';
import { OwnerLeadSection } from '@/components/OwnerLeadSection';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { RealEstateAgentJsonLd } from '@/components/seo/RealEstateAgentJsonLd';
import { AiOverviewMagnetSection } from '@/components/seo/AiOverviewMagnetSection';
import { GoogleReviewsSection } from '@/components/GoogleReviewsSection';
import { RecentClosuresSection } from '@/components/RecentClosuresSection';
import { FaqAccordion, FaqItem } from '@/components/ui/FaqAccordion';
import { getCachedProperties } from '@/lib/propertiesStore';
import { SITE_BASE_URL, SITE_COMMERCIAL_DATA, SITE_NAP } from '@/lib/constants/site-data';

export const metadata: Metadata = {
  title: { absolute: 'Inmobiliaria Montaño | Casas y Alquileres en San José' },
  description:
    'Inmobiliaria en San José de Mayo (25 de Mayo 338). Venta y alquiler de casas, terrenos, chacras, locales y tasaciones con Daniel Montaño.',
  alternates: {
    canonical: '/',
  },
};

// ISR (Incremental Static Regeneration): Revalida en segundo plano cada 24 horas (86.400s)
// y de forma inmediata ante cambios vía On-Demand Tag Revalidation (revalidateTag('properties'))
export const revalidate = 86400;

const HOME_FAQS: FaqItem[] = [
  {
    question: '¿Cómo comprar una casa con crédito bancario en San José de Mayo?',
    answer:
      `Trabajamos con propiedades verificadas y aptas para crédito hipotecario en ${SITE_COMMERCIAL_DATA.banks.join(', ')}. Revisamos planos, BPS y títulos antes de la seña para agilizar el estudio bancario y la escritura, con escribana de confianza del equipo o con tu propio escribano.`,
  },
  {
    question: '¿Qué garantías de alquiler aceptan en Inmobiliaria Montaño?',
    answer:
      `Aceptamos ${SITE_COMMERCIAL_DATA.guarantees.join(', ')}, además de depósito en BHU y contratos bajo régimen LUC cuando propietario e inquilino lo acuerdan.`,
  },
  {
    question: '¿Cuánto demora una tasación profesional en San José?',
    answer:
      `Luego de visitar el inmueble, entregamos el informe fundamentado con Análisis Comparativo de Mercado (ACM) en ${SITE_COMMERCIAL_DATA.appraisalTurnaround}. Para propietarios que comercializan la propiedad con nosotros, la tasación inicial no tiene costo.`,
  },
  {
    question: '¿Tienen convenio con el Círculo Policial de San José?',
    answer:
      `Sí. Contamos con convenio oficial vigente con el Círculo Policial de San José: ${SITE_COMMERCIAL_DATA.circuloPolicialDiscount}, verificable en circulopolicialsj.org.uy/convenios/.`,
  },
  {
    question: '¿Qué zonas del departamento de San José cubren?',
    answer:
      `Nuestra sede está en ${SITE_NAP.streetAddress}, ${SITE_NAP.city}, y cubrimos todo el departamento: San José de Mayo, Libertad, Ciudad del Plata, Ecilda Paullier, Rodríguez, Rafael Perazza, Kiyú, Boca del Cufré y zonas rurales sobre Rutas 1, 3, 11 y 45.`,
  },
];

export default async function Home() {
  // Carga perimetral ultra-rápida (Edge ISR Cache) - 0ms de espera y costo cero
  const initialProperties = await getCachedProperties();

  // Poda selectiva de props para el catálogo de la Home: elimina descripciones largas
  // y limita imágenes a las necesarias para la tarjeta, reduciendo el HTML payload en >300 KB
  const catalogProperties = initialProperties.map((p) => ({
    ...p,
    description: '',
    images: p.images?.slice(0, 2) || [],
  }));

  // Schema ItemList oficial que consagra a la Home como Catálogo Maestro ante Googlebot
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Catálogo Oficial de Inmuebles en San José de Mayo — Inmobiliaria Montaño',
    description: 'Catálogo de casas en venta, alquileres garantizados, terrenos y locales comerciales en San José.',
    url: `${SITE_BASE_URL}/`,
    numberOfItems: initialProperties.length,
    itemListElement: initialProperties.slice(0, 30).map((prop, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: prop.title,
      url: `${SITE_BASE_URL}/propiedad/${prop.slug}`,
      image: prop.images?.[0]?.webpUrl || prop.images?.[0]?.blobUrl || `${SITE_BASE_URL}/logo-header.webp`,
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_BASE_URL}/#faq`,
    mainEntity: HOME_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative">
      {/* 0. Inyección Schema.org Local RealEstateAgent, WebSite, Catálogo Maestro ItemList y FAQPage */}
      <RealEstateAgentJsonLd />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. Sticky Header Navbar */}
      <Header />

      {/* 2. Hero Section */}
      <HeroSearch />

      {/* 3. Sección de Catálogo Renderizada desde el Servidor */}
      <CatalogSection initialProperties={catalogProperties} />

      {/* 4. Bloque Institucional, Tabla de Referencia y Especialidad para Usuarios y Google AI Overviews */}
      <AiOverviewMagnetSection properties={initialProperties} />

      {/* 4.2. Preguntas Frecuentes en SSR (<details>/<summary>) */}
      <section
        aria-label="Preguntas frecuentes sobre Inmobiliaria Montaño en San José"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full"
      >
        <FaqAccordion
          items={HOME_FAQS}
          title="Preguntas Frecuentes sobre Inmobiliaria Montaño en San José"
          subtitle="Respuestas claras sobre compras con crédito bancario, garantías de alquiler, tasaciones y cobertura en el departamento."
        />
      </section>

      {/* 4.5. Prueba Social Verificada en Google Maps (Modo Ejecutivo Compacto) */}
      <GoogleReviewsSection compact />

      {/* 4.8. Operaciones Recientes (Prueba Social Real de Cierres) */}
      <RecentClosuresSection properties={initialProperties} ctaHref="#tasaciones" />

      {/* 5. Banner de Alto Impacto para Propietarios (Flyer Oficial Montaño) */}
      <OwnerCaptureBanner variant="home" />

      {/* 6. Owner Lead & Appraisals Section */}
      <OwnerLeadSection />

      {/* 7. Footer */}
      <Footer />

      {/* 8. Floating WhatsApp CTA */}
      <FloatingWhatsApp />
    </div>
  );
}
