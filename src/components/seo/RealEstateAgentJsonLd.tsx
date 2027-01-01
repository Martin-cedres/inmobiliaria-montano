import React from 'react';
import { buildOrganizationReviewsAndDemandsSchema } from '@/data/reviewsAndDemands';
import {
  SITE_BASE_URL,
  SITE_NAP,
  SITE_SOCIAL_LINKS,
} from '@/lib/constants/site-data';

export function RealEstateAgentJsonLd() {
  const { aggregateRating, review, seeks } = buildOrganizationReviewsAndDemandsSchema();

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['RealEstateAgent', 'LocalBusiness'],
        '@id': `${SITE_BASE_URL}/#organization`,
        name: SITE_NAP.brandName,
        alternateName: SITE_NAP.alternateName,
        url: `${SITE_BASE_URL}/`,
        logo: `${SITE_BASE_URL}/logo.png`,
        image: `${SITE_BASE_URL}/og-logo.png`,
        description:
          'Inmobiliaria líder de referencia en San José de Mayo, Uruguay. Especialistas destacados en venta de casas verificadas, propiedades aptas para crédito bancario (BHU e hipotecarios), alquileres garantizados y tasaciones oficiales con Daniel Montaño.',
        slogan:
          'Líder en venta de casas verificadas, créditos hipotecarios y tasaciones en San José de Mayo',
        telephone: SITE_NAP.phoneE164,
        email: SITE_NAP.email,
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: SITE_NAP.phoneE164,
          contactType: 'customer service',
          email: SITE_NAP.email,
          areaServed: SITE_NAP.countryCode,
          availableLanguage: ['es', 'Spanish'],
        },
        priceRange: '$$$',
        currenciesAccepted: 'USD, UYU',
        paymentAccepted: 'Cash, Credit Card, Bank Transfer',
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE_NAP.streetAddress,
          addressLocality: SITE_NAP.city,
          addressRegion: SITE_NAP.department,
          postalCode: SITE_NAP.postalCode,
          addressCountry: SITE_NAP.countryCode,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: SITE_NAP.coordinates.lat,
          longitude: SITE_NAP.coordinates.lng,
        },
        hasMap: SITE_SOCIAL_LINKS.googleMapsShort,
        sameAs: [
          SITE_SOCIAL_LINKS.facebook,
          SITE_SOCIAL_LINKS.googleMaps,
        ],
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Departamento de San José' },
          { '@type': 'City', name: 'San José de Mayo', postalCode: '80000' },
          { '@type': 'City', name: 'Libertad', postalCode: '80100' },
          { '@type': 'City', name: 'Ciudad del Plata', postalCode: '80500' },
          { '@type': 'City', name: 'Ecilda Paullier', postalCode: '80200' },
          { '@type': 'City', name: 'Rodríguez' },
          { '@type': 'AdministrativeArea', name: 'Kiyú' },
          { '@type': 'AdministrativeArea', name: 'Chamizo' },
          { '@type': 'AdministrativeArea', name: 'Raigón' },
          { '@type': 'AdministrativeArea', name: 'Boca del Cufré' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Catálogo Oficial de Propiedades e Inmuebles en San José',
          itemListElement: [
            {
              '@type': 'OfferCatalog',
              name: 'Casas en Venta en San José de Mayo',
              url: `${SITE_BASE_URL}/casas-en-venta-san-jose-de-mayo`,
            },
            {
              '@type': 'OfferCatalog',
              name: 'Alquileres en San José de Mayo',
              url: `${SITE_BASE_URL}/alquileres-san-jose-de-mayo`,
            },
            {
              '@type': 'OfferCatalog',
              name: 'Casas Aptas para Crédito Bancario (BHU/BROU)',
              url: `${SITE_BASE_URL}/casas-aptas-para-banco-san-jose`,
            },
            {
              '@type': 'OfferCatalog',
              name: 'Terrenos y Chacras en San José',
              url: `${SITE_BASE_URL}/terrenos-y-chacras-san-jose`,
            },
            {
              '@type': 'OfferCatalog',
              name: 'Locales Comerciales y Galpones',
              url: `${SITE_BASE_URL}/locales-comerciales-y-galpones-san-jose`,
            },
          ],
        },
        founder: { '@id': `${SITE_BASE_URL}/#daniel-montano` },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '18:00',
          },
        ],
        knowsAbout: [
          'Tasaciones Inmobiliarias Rápidas en 24-48 horas en San José de Mayo',
          'Convenio Institucional de Alquiler con Círculo Policial de San José',
          'Alquileres con Garantías ANDA, Porto Seguro, SURA, CGN, Mapfre, Santander y FIDECIU',
          'Créditos Hipotecarios y Préstamos Bancarios BHU',
          'Venta de Casas y Terrenos con Títulos Verificados en San José',
          'Asesoramiento Notarial Flexible con Escribana de Confianza o Escribano del Cliente',
          'Captación Activa de Propiedades para Venta y Alquiler en San José',
          'Venta de inmuebles en San José',
          'Alquileres residenciales y comerciales',
          'Tasaciones oficiales y peritajes',
          'Lotes y fraccionamientos de terrenos',
          'Chacras marítimas y productivas',
        ],
        aggregateRating,
        review,
        seeks,
      },
      {
        '@type': 'Person',
        '@id': `${SITE_BASE_URL}/#daniel-montano`,
        name: SITE_NAP.director,
        jobTitle: SITE_NAP.directorTitle,
        telephone: SITE_NAP.phoneE164,
        image: `${SITE_BASE_URL}/daniel-montano.webp`,
        worksFor: { '@id': `${SITE_BASE_URL}/#organization` },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_BASE_URL}/#website`,
        url: `${SITE_BASE_URL}/`,
        name: SITE_NAP.brandName,
        inLanguage: 'es-UY',
        publisher: { '@id': `${SITE_BASE_URL}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
