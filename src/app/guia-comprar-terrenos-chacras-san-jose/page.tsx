import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { FaqAccordion, FaqItem } from '@/components/ui/FaqAccordion';
import { DepartmentInterlinking } from '@/components/seo/DepartmentInterlinking';
import { buildGeneralWhatsAppLink } from '@/utils/whatsapp';
import { SITE_BASE_URL, SITE_NAP } from '@/lib/constants/site-data';
import {
  Compass,
  CheckCircle2,
  ChevronRight,
  BookOpen,
  Calendar,
  ShieldCheck,
  ArrowRight,
  PhoneCall,
} from 'lucide-react';

const PAGE_PATH = '/guia-comprar-terrenos-chacras-san-jose';
const PAGE_URL = `${SITE_BASE_URL}${PAGE_PATH}`;

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Guía para Comprar Terrenos y Chacras en San José',
  description:
    'Qué revisar antes de comprar un solar, terreno o chacra en San José, Uruguay: servicios (OSE, UTE, saneamiento), Índice CONEAT, aguadas, padrón, planos y costos reales.',
  keywords: [
    'comprar terreno san jose uruguay',
    'comprar chacra san jose indice coneat',
    'requisitos comprar solar uruguay',
    'gastos compra terreno uruguay itp escribano',
    'terrenos y chacras san jose de mayo',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Guía para Comprar Terrenos, Solares y Chacras en San José | Inmobiliaria Montaño',
    description:
      'Checklist técnico, comparativa solar vs. fracción vs. chacra, verificaciones catastrales y costos al comprar tierra en Uruguay.',
    url: PAGE_URL,
    siteName: SITE_NAP.brandName,
    locale: 'es_UY',
    type: 'article',
    images: [
      {
        url: `${SITE_BASE_URL}/og-logo.png`,
        width: 1200,
        height: 630,
        alt: 'Guía de Terrenos y Chacras en San José — Inmobiliaria Montaño',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Guía para Comprar Terrenos y Chacras en San José',
    description: 'Servicios, CONEAT, documentación y costos para comprar tierra en San José.',
    images: [`${SITE_BASE_URL}/og-logo.png`],
  },
};

const FAQS: FaqItem[] = [
  {
    question: '¿Qué es el Índice CONEAT y por qué importa al comprar una chacra?',
    answer:
      'El Índice CONEAT mide la productividad relativa de los suelos rurales en Uruguay respecto a la media nacional (índice 100). Es clave para comparar fracciones agrícolas, ganaderas o lecheras en el departamento de San José junto con las aguadas y el acceso.',
  },
  {
    question: '¿Qué servicios conviene chequear antes de comprar un solar urbano?',
    answer:
      'Verificá disponibilidad y cercanía de agua de OSE, energía eléctrica de UTE, saneamiento (o factibilidad de pozo séptico), alumbrado público, calle afirmada/pavimentada y fibra óptica si trabajás remoto.',
  },
  {
    question: '¿Qué gastos paga el comprador al adquirir un terreno o chacra en Uruguay?',
    answer:
      'Los costos habituales son el ITP (2% sobre valor catastral), honorarios de escribano (habitualmente 3% + IVA), comisión inmobiliaria (3% + IVA), timbres e inscripciones registrales. Confirmá siempre el monto exacto con tu escribano actuante.',
  },
  {
    question: '¿Puedo comprar con mi propio escribano en Inmobiliaria Montaño?',
    answer:
      'Sí. Contamos con escribana de confianza para agilizar el estudio de títulos, pero tenés libertad absoluta para operar con el escribano que elijas.',
  },
];

export default function GuiaComprarTerrenosChacrasPage() {
  const whatsappUrl = buildGeneralWhatsAppLink('general');

  const schemaJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${PAGE_URL}#article`,
        isPartOf: { '@id': `${SITE_BASE_URL}/#website` },
        headline: 'Guía para Comprar Terrenos, Solares y Chacras en San José: Servicios, CONEAT y Títulos',
        description:
          'Comparativa entre solar urbano, fracción suburbana y chacra rural en San José, verificaciones notariales y costos de compra en Uruguay.',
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
            name: 'Terrenos y Chacras en San José',
            item: `${SITE_BASE_URL}/terrenos-y-chacras-san-jose`,
          },
          { '@type': 'ListItem', position: 3, name: 'Guía de Terrenos y Chacras', item: PAGE_URL },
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
              <Link href="/terrenos-y-chacras-san-jose" className="hover:text-white">Terrenos y Chacras</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-amber-300 font-semibold">Guía de Terrenos y Chacras</span>
            </nav>

            <span className="inline-flex items-center space-x-2 bg-white/10 border border-white/15 px-3.5 py-1 rounded-full text-xs font-bold text-amber-300">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Guía Técnica y Notarial • San José, Uruguay</span>
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Guía para Comprar Terrenos, Solares y Chacras en San José
            </h1>

            <p className="text-sm sm:text-lg text-slate-100 leading-relaxed max-w-3xl">
              Antes de comprar un terreno, solar o chacra en San José verificá el número de padrón, el plano de mensura inscripto en Catastro, el estado de Contribución Inmobiliaria y Primaria, la llegada de servicios (OSE, UTE, saneamiento o aguadas) y el Índice CONEAT cuando se trata de inmuebles rurales.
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
          {/* Tabla 1 */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Solar urbano vs. fracción suburbana vs. chacra o campo
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Cada tipo de suelo tiene reglas de uso, servicios y parámetros de valorización distintos en el departamento de San José. Compará los factores técnicos principales antes de definir tu inversión.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[620px]">
                <thead className="bg-[#5E1754] text-white">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-extrabold">Tipo de inmueble</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Servicios clave</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Parámetro técnico</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Accesos habituales</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Solar urbano</th>
                    <td className="py-3 px-4">OSE, UTE, saneamiento y fibra óptica</td>
                    <td className="py-3 px-4">Frente, nivelación, retiros y altura permitida</td>
                    <td className="py-3 px-4">San José de Mayo, Libertad y centros urbanos</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Fracción suburbana</th>
                    <td className="py-3 px-4">Agua, energía UTE y caminería firme</td>
                    <td className="py-3 px-4">Zonificación municipal e impacto logístico/residencial</td>
                    <td className="py-3 px-4">Arroyo Mallada, bypass Rutas 3 y 11</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Chacra / Campo</th>
                    <td className="py-3 px-4">Luz rural, pozo/tajamar, arroyo y alambrados</td>
                    <td className="py-3 px-4">Índice CONEAT, topografía e infraestructura</td>
                    <td className="py-3 px-4">Rutas 1, 3, 11 y 45 (acceso todo el año)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Tabla 2 */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Verificaciones notariales y costos habituales en Uruguay
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Una revisión documental ordenada antes del boleto de reserva evita atrasos por planos desactualizados, deudas municipales o diferencias de área en mejoras construidas.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[560px]">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-extrabold">Ítem a verificar / Costo</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Referencia / Qué controla</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Momento</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Padrón y Plano de mensura</th>
                    <td className="py-3 px-4">Límites exactos, superficie e inscripción en Catastro</td>
                    <td className="py-3 px-4">Antes de señar</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Contribución y Primaria</th>
                    <td className="py-3 px-4">Certificados libres de deuda urbana o rural</td>
                    <td className="py-3 px-4">Estudio de títulos</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Situación BPS (si hay mejoras)</th>
                    <td className="py-3 px-4">Regularización de galpones, viviendas o reformas</td>
                    <td className="py-3 px-4">Estudio de títulos</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">ITP (Impuesto Trasmisiones)</th>
                    <td className="py-3 px-4">2% sobre valor catastral (comprador)</td>
                    <td className="py-3 px-4">Escritura definitiva</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Honorarios Escribano</th>
                    <td className="py-3 px-4">Habitualmente 3% + IVA + timbres e inscripciones</td>
                    <td className="py-3 px-4">Escritura definitiva</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Comisión Inmobiliaria</th>
                    <td className="py-3 px-4">3% + IVA (estándar del mercado uruguayo)</td>
                    <td className="py-3 px-4">Firma / cierre</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Checklist */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Checklist técnico para visitar un terreno o chacra
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Revisar estos puntos en el lugar te ayuda a calcular la inversión real más allá del precio publicado.
            </p>
            <ul className="space-y-3 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E85D04] flex-shrink-0 mt-1" />
                <span><strong>Drenaje y nivelación:</strong> Visitá el predio después de lluvias si podés y verificá escurrimiento natural del agua.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E85D04] flex-shrink-0 mt-1" />
                <span><strong>Distancia a redes de OSE y UTE:</strong> Evaluá el costo de conexión si los servicios no pasan por el frente.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E85D04] flex-shrink-0 mt-1" />
                <span><strong>Acceso para camiones o maquinaria:</strong> En chacras y predios logísticos confirmá que la caminería sea transitable todo el año.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E85D04] flex-shrink-0 mt-1" />
                <span><strong>Aptitud de uso / normativa local:</strong> Confirmá con la Intendencia de San José o arquitecto si tu proyecto cumple retiros y destino permitido.</span>
              </li>
            </ul>
          </section>

          <section className="pt-2">
            <FaqAccordion
              items={FAQS}
              title="Preguntas frecuentes"
              subtitle="Dudas habituales sobre compra de terrenos, solares y chacras en San José."
            />
          </section>

          <section className="bg-gradient-to-r from-[#5E1754] to-[#43123C] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-xl sm:text-2xl font-black">
                ¿Buscás terreno o chacra en San José?
              </h2>
              <p className="text-sm text-purple-100">
                Revisá las opciones disponibles o coordiná una tasación/búsqueda personalizada con Daniel Montaño.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Link
                href="/terrenos-y-chacras-san-jose"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#5E1754] font-black text-xs sm:text-sm px-5 py-3 rounded-xl hover:bg-amber-50 transition-colors whitespace-nowrap"
              >
                <Compass className="w-4 h-4" />
                <span>Ver terrenos y chacras</span>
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
