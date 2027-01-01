import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { FaqAccordion, FaqItem } from '@/components/ui/FaqAccordion';
import { DepartmentInterlinking } from '@/components/seo/DepartmentInterlinking';
import { SAN_JOSE_LOCATIONS } from '@/data/locations';
import { buildGeneralWhatsAppLink } from '@/utils/whatsapp';
import { SITE_BASE_URL, SITE_NAP } from '@/lib/constants/site-data';
import {
  MapPin,
  CheckCircle2,
  ChevronRight,
  BookOpen,
  Calendar,
  ShieldCheck,
  ArrowRight,
  PhoneCall,
} from 'lucide-react';

const PAGE_PATH = '/guia-barrios-zonas-san-jose';
const PAGE_URL = `${SITE_BASE_URL}${PAGE_PATH}`;

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Guía de Barrios y Localidades en San José, Uruguay',
  description:
    'Comparativa de barrios de San José de Mayo (Centro, Molino, Arriaga, Parque Rodó, Arroyo Mallada) y localidades del departamento (Libertad, Ciudad del Plata, Kiyú, Ecilda Paullier).',
  keywords: [
    'mejores barrios san jose de mayo',
    'donde vivir en san jose uruguay',
    'barrio molino parque rodo arroyo mallada san jose',
    'localidades de san jose uruguay para invertir',
    'libertad ciudad del plata kiyu propiedades',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Guía de Barrios y Localidades para Vivir o Invertir en San José | Inmobiliaria Montaño',
    description:
      'Perfil urbano, rutas y tipo de propiedades habituales en cada barrio de San José de Mayo y localidades del departamento.',
    url: PAGE_URL,
    siteName: SITE_NAP.brandName,
    locale: 'es_UY',
    type: 'article',
    images: [
      {
        url: `${SITE_BASE_URL}/og-logo.png`,
        width: 1200,
        height: 630,
        alt: 'Guía de Barrios y Zonas en San José — Inmobiliaria Montaño',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Guía de Barrios y Localidades en San José',
    description: 'Dónde vivir o invertir en San José de Mayo y todo el departamento.',
    images: [`${SITE_BASE_URL}/og-logo.png`],
  },
};

const CAPITAL_NEIGHBORHOODS = [
  {
    name: 'Centro',
    profile: 'Comercial, administrativo y con máxima cercanía a servicios',
    access: 'Peatonal Asamblea, calle Sarandí, 25 de Mayo y plazas céntricas',
    typical: 'Casas tradicionales, apartamentos, locales comerciales y PH',
  },
  {
    name: 'Barrio Molino',
    profile: 'Residencial consolidado, cercano a ejes educativos y de servicios',
    access: 'Conexión rápida al Centro y salidas urbanas',
    typical: 'Casas familiares de 2 a 3 dormitorios y viviendas en PH',
  },
  {
    name: 'Plaza Arriaga',
    profile: 'Entorno barrial tranquilo con buena conectividad céntrica',
    access: 'Cercanía a avenidas urbanas y servicios cotidianos',
    typical: 'Casas con patio/fondo y oportunidades para familia o renta',
  },
  {
    name: 'Parque Rodó / Prado',
    profile: 'Zona residencial con espacios verdes y alta demanda familiar',
    access: 'Entorno arbolado a minutos del casco céntrico',
    typical: 'Viviendas familiares, terrenos y propiedades con jardín',
  },
  {
    name: 'Arroyo Mallada',
    profile: 'Área residencial y suburbana en expansión y valorización',
    access: 'Conectividad hacia la ciudad y rutas nacionales',
    typical: 'Terrenos, solares, casas recientes y proyectos residenciales',
  },
] as const;

const FAQS: FaqItem[] = [
  {
    question: '¿Qué barrios de San José de Mayo convienen más para vivienda familiar?',
    answer:
      'Las familias suelen priorizar Centro (por cercanía a liceos y servicios), Barrio Molino, Plaza Arriaga y Parque Rodó / Prado por su entorno tranquilo y verde. Arroyo Mallada destaca para quienes buscan más terreno o vivienda nueva.',
  },
  {
    question: '¿Qué zonas tienen mejor conectividad con Montevideo?',
    answer:
      'Las localidades sobre el eje de Ruta 1 (Ciudad del Plata, Libertad, Puntas de Valdez, Rafael Perazza y Ecilda Paullier) ofrecen acceso directo hacia Montevideo y Colonia.',
  },
  {
    question: '¿Dónde buscar solares o chacras dentro del departamento?',
    answer:
      'Para solares urbanos destacan San José de Mayo, Libertad y Arroyo Mallada. Para chacras residenciales o productivas, los corredores de Rutas 1, 3, 11 y 45 concentran buena accesibilidad todo el año.',
  },
  {
    question: '¿Inmobiliaria Montaño trabaja solo en San José de Mayo?',
    answer:
      'No. Aunque nuestra oficina está en Calle 25 de Mayo 338, San José de Mayo, asesoramos en todo el departamento: Libertad, Ciudad del Plata, Ecilda Paullier, Rodríguez, Rafael Perazza, Kiyú, Boca del Cufré y zonas rurales.',
  },
];

export default function GuiaBarriosZonasSanJosePage() {
  const whatsappUrl = buildGeneralWhatsAppLink('general');
  const departmentRows = SAN_JOSE_LOCATIONS.slice(0, 8);

  const schemaJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${PAGE_URL}#article`,
        isPartOf: { '@id': `${SITE_BASE_URL}/#website` },
        headline: 'Guía de Barrios y Localidades para Vivir o Invertir en San José, Uruguay',
        description:
          'Comparativa de barrios de San José de Mayo y localidades del departamento según perfil urbano, accesos y tipo de inmuebles.',
        url: PAGE_URL,
        inLanguage: 'es-UY',
        datePublished: '2026-10-25T00:00:00.000Z',
        dateModified: '2026-10-25T00:00:00.000Z',
        author: {
          '@type': 'Person',
          '@id': `${SITE_BASE_URL}/#daniel-montano`,
          name: SITE_NAP.director,
          jobTitle: SITE_NAP.directorTitle,
        },
        publisher: {
          '@type': 'RealEstateAgent',
          '@id': `${SITE_BASE_URL}/#organization`,
          name: SITE_NAP.brandName,
        },
        mainEntityOfPage: PAGE_URL,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_BASE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Inmobiliaria San José',
            item: `${SITE_BASE_URL}/inmobiliaria-san-jose`,
          },
          { '@type': 'ListItem', position: 3, name: 'Guía de Barrios y Zonas', item: PAGE_URL },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />
      <Header />

      <main className="flex-grow">
        <section className="bg-gradient-to-br from-[#191024] via-[#2D0B28] to-[#5E1754] text-white py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-1.5 text-xs text-purple-200">
              <Link href="/" className="hover:text-white">Inicio</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/inmobiliaria-san-jose" className="hover:text-white">Inmobiliaria San José</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-amber-300 font-semibold">Guía de Barrios y Zonas</span>
            </nav>

            <span className="inline-flex items-center space-x-2 bg-white/10 border border-white/15 px-3.5 py-1 rounded-full text-xs font-bold text-amber-300">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Cobertura Territorial • San José, Uruguay</span>
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Guía de Barrios y Localidades para Vivir o Invertir en San José
            </h1>

            <p className="text-sm sm:text-lg text-slate-100 leading-relaxed max-w-3xl">
              En San José de Mayo los barrios más buscados son Centro, Barrio Molino, Plaza Arriaga, Parque Rodó / Prado y Arroyo Mallada. En el resto del departamento destacan Libertad y Ciudad del Plata sobre Ruta 1, Ecilda Paullier, Rodríguez y los balnearios Kiyú y Boca del Cufré.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-purple-200 pt-2">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-300" />
                Actualizado: Octubre 2026
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                Por {SITE_NAP.director} ({SITE_NAP.brandName})
              </span>
            </div>
          </div>
        </section>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
          {/* Tabla 1: Barrios de San José de Mayo */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Principales barrios y zonas de San José de Mayo
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Elegir el barrio correcto en la capital departamental depende de si priorizás caminar a servicios y comercios, buscar tranquilidad cerca de espacios verdes o acceder a terrenos más amplios en zonas de expansión.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[600px]">
                <thead className="bg-[#5E1754] text-white">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-extrabold">Barrio / Zona</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Perfil urbano</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Accesos y referencias</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Inmuebles habituales</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {CAPITAL_NEIGHBORHOODS.map((b, idx) => (
                    <tr key={b.name} className={idx % 2 === 1 ? 'bg-slate-50/70' : undefined}>
                      <th scope="row" className="py-3 px-4 font-bold text-slate-900 whitespace-nowrap">
                        {b.name}
                      </th>
                      <td className="py-3 px-4">{b.profile}</td>
                      <td className="py-3 px-4">{b.access}</td>
                      <td className="py-3 px-4">{b.typical}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Tabla 2: Localidades del departamento desde SAN_JOSE_LOCATIONS */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Ciudades, villas y balnearios del departamento de San José
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              San José combina una capital administrativa sobre Rutas 3 y 11, un corredor agroindustrial y metropolitano en Ruta 1 y balnearios consolidados sobre el Río de la Plata.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[620px]">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-extrabold">Localidad</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Tipo</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">CP</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Rutas</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Perfil</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {departmentRows.map((loc, idx) => (
                    <tr key={loc.slug} className={idx % 2 === 1 ? 'bg-slate-50/70' : undefined}>
                      <th scope="row" className="py-3 px-4 font-bold text-slate-900 whitespace-nowrap">
                        {loc.shortName}
                      </th>
                      <td className="py-3 px-4 capitalize">{loc.zoneType}</td>
                      <td className="py-3 px-4 font-mono text-xs">{loc.postalCode}</td>
                      <td className="py-3 px-4 whitespace-nowrap">{loc.mainRoutes.join(', ')}</td>
                      <td className="py-3 px-4 text-slate-600">{loc.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Checklist */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Cómo elegir la mejor zona según tu objetivo
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Antes de decidir compra o alquiler, evaluá el uso real que le vas a dar al inmueble en los próximos cinco años.
            </p>
            <ul className="space-y-3 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E85D04] flex-shrink-0 mt-1" />
                <span><strong>Vivienda familiar:</strong> Priorizá cercanía a centros educativos, saneamiento, iluminación y transporte en Centro, Molino, Arriaga o Parque Rodó.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E85D04] flex-shrink-0 mt-1" />
                <span><strong>Renta anual estable:</strong> Las casas y apartamentos de 1 a 2 dormitorios en zonas céntricas mantienen rotación constante con garantías tradicionales.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E85D04] flex-shrink-0 mt-1" />
                <span><strong>Inversión o crecimiento:</strong> Arroyo Mallada, Libertad y los ejes de Rutas 1, 3 y 11 concentran demanda de solares, logística y desarrollos.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E85D04] flex-shrink-0 mt-1" />
                <span><strong>Descanso o retiro:</strong> Kiyú, Boca del Cufré y chacras próximas a rutas combinan entorno natural con acceso todo el año.</span>
              </li>
            </ul>
          </section>

          <section className="pt-2">
            <FaqAccordion
              items={FAQS}
              title="Preguntas frecuentes"
              subtitle="Consultas habituales sobre barrios de San José de Mayo y localidades vecinas."
            />
          </section>

          {/* CTAs internos */}
          <section className="bg-gradient-to-r from-[#5E1754] to-[#43123C] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-xl sm:text-2xl font-black">
                Explorá propiedades reales por zona y valores de referencia
              </h2>
              <p className="text-sm text-purple-100">
                Consultá el catálogo activo o revisá el observatorio de precios de San José.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Link
                href="/casas-en-venta-san-jose-de-mayo"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#5E1754] font-black text-xs sm:text-sm px-5 py-3 rounded-xl hover:bg-amber-50 transition-colors whitespace-nowrap"
              >
                <MapPin className="w-4 h-4" />
                <span>Casas en venta</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#E85D04] hover:bg-[#d15203] text-white font-black text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4" />
                <span>WhatsApp 092 776 715</span>
              </a>
            </div>
          </section>

          <DepartmentInterlinking currentPath={PAGE_PATH} />
        </article>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
