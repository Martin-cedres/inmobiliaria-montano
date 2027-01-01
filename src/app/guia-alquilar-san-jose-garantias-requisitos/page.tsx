import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { FaqAccordion, FaqItem } from '@/components/ui/FaqAccordion';
import { DepartmentInterlinking } from '@/components/seo/DepartmentInterlinking';
import { buildGeneralWhatsAppLink } from '@/utils/whatsapp';
import {
  SITE_BASE_URL,
  SITE_COMMERCIAL_DATA,
  SITE_NAP,
  SITE_SOCIAL_LINKS,
} from '@/lib/constants/site-data';
import {
  Key,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  BookOpen,
  Calendar,
  ExternalLink,
  ArrowRight,
  PhoneCall,
} from 'lucide-react';

const PAGE_PATH = '/guia-alquilar-san-jose-garantias-requisitos';
const PAGE_URL = `${SITE_BASE_URL}${PAGE_PATH}`;

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Guía para Alquilar en San José: Garantías y Requisitos',
  description:
    'Todo lo que necesitás saber para alquilar en San José de Mayo: garantías ANDA, CGN, Porto, SURA, BHU y LUC, gastos que paga cada parte y convenio Círculo Policial 10% OFF.',
  keywords: [
    'alquilar en san jose de mayo requisitos',
    'garantias de alquiler san jose uruguay',
    'alquiler anda cgn porto seguro san jose',
    'alquiler sin garantia luc san jose',
    'gastos alquiler inquilino propietario uruguay',
    'convenio circulo policial san jose alquileres',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Guía para Alquilar en San José: Garantías, Costos y Requisitos | Inmobiliaria Montaño',
    description:
      'Comparativa real de garantías aceptadas, reparto de gastos entre inquilino y propietario y checklist para mudarte en San José de Mayo.',
    url: PAGE_URL,
    siteName: SITE_NAP.brandName,
    locale: 'es_UY',
    type: 'article',
    images: [
      {
        url: `${SITE_BASE_URL}/og-logo.png`,
        width: 1200,
        height: 630,
        alt: 'Guía para Alquilar en San José — Inmobiliaria Montaño',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Guía para Alquilar en San José: Garantías y Requisitos',
    description: 'Garantías aceptadas, gastos y checklist para alquilar en San José de Mayo.',
    images: [`${SITE_BASE_URL}/og-logo.png`],
  },
};

const FAQS: FaqItem[] = [
  {
    question: '¿Qué garantías de alquiler acepta Inmobiliaria Montaño en San José?',
    answer: `Trabajamos con ${SITE_COMMERCIAL_DATA.guarantees.join(', ')}, además de depósito en BHU y contratos bajo régimen de libre contratación LUC (Ley N° 19.889) cuando propietario e inquilino lo acuerdan.`,
  },
  {
    question: '¿Cuál es el beneficio del Círculo Policial de San José?',
    answer: `Los socios del Círculo Policial de San José cuentan con un convenio oficial vigente que otorga ${SITE_COMMERCIAL_DATA.circuloPolicialDiscount}, verificable en circulopolicialsj.org.uy/convenios/.`,
  },
  {
    question: '¿Qué gastos corresponden al inquilino y cuáles al propietario?',
    answer:
      'Habitualmente el inquilino abona el alquiler mensual, consumos de UTE, OSE e Internet, tributos domiciliarios y gastos comunes si existen. El propietario cubre Contribución Inmobiliaria, Impuesto de Primaria y reparaciones estructurales.',
  },
  {
    question: '¿Se puede alquilar sin garantía tradicional en San José?',
    answer:
      'Sí. La Ley N° 19.889 (LUC) habilita contratos sin garantía tradicional cuando ambas partes están de acuerdo. En Inmobiliaria Montaño redactamos contratos claros con inventario fotográfico para proteger tanto al propietario como al inquilino.',
  },
  {
    question: '¿Qué plazo tienen los contratos de alquiler de vivienda?',
    answer:
      'Lo habitual en vivienda urbana en Uruguay es de 2 años (con opción a prórroga) o de 1 año según acuerdo entre las partes. En locales comerciales los plazos suelen ir de 2 a 5 años.',
  },
];

export default function GuiaAlquilarSanJosePage() {
  const whatsappUrl = buildGeneralWhatsAppLink('general');

  const schemaJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${PAGE_URL}#article`,
        isPartOf: { '@id': `${SITE_BASE_URL}/#website` },
        headline: 'Guía Completa para Alquilar en San José de Mayo: Garantías, Costos y Requisitos',
        description:
          'Comparativa de garantías aceptadas en Uruguay, reparto de gastos y requisitos para alquilar vivienda o local en San José.',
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
            name: 'Alquileres en San José de Mayo',
            item: `${SITE_BASE_URL}/alquileres-san-jose-de-mayo`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Guía de Alquileres y Garantías',
            item: PAGE_URL,
          },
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
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#191024] via-[#2D0B28] to-[#5E1754] text-white py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-1.5 text-xs text-purple-200">
              <Link href="/" className="hover:text-white">Inicio</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/alquileres-san-jose-de-mayo" className="hover:text-white">Alquileres</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-amber-300 font-semibold">Guía de Alquileres y Garantías</span>
            </nav>

            <span className="inline-flex items-center space-x-2 bg-white/10 border border-white/15 px-3.5 py-1 rounded-full text-xs font-bold text-amber-300">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Guía Práctica Local • San José, Uruguay</span>
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Guía para Alquilar en San José de Mayo: Garantías, Costos y Requisitos
            </h1>

            <p className="text-sm sm:text-lg text-slate-100 leading-relaxed max-w-3xl">
              Para alquilar una casa, apartamento o local en San José de Mayo necesitás elegir una garantía compatible con el propietario ({SITE_COMMERCIAL_DATA.guarantees.join(', ')}, depósito BHU o régimen LUC), reunir ingresos demostrables y dejar por escrito el reparto de gastos. En Inmobiliaria Montaño acompañamos todo el contrato con atención directa de Daniel Montaño.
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
          {/* Sección 1 + Tabla 1 */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Comparativa de garantías de alquiler en San José
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Cada garantía tiene requisitos y plazos de aprobación diferentes según tu actividad laboral o el tipo de inmueble. Revisar esta comparativa antes de visitar una propiedad te permite llegar con la carpeta pronta y reservar sin demoras.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[600px]">
                <thead className="bg-[#5E1754] text-white">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-extrabold">Garantía / Modalidad</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">A quién suele servir</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Requisito clave</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Notas en San José</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">ANDA</th>
                    <td className="py-3 px-4">Socios activos y pasivos</td>
                    <td className="py-3 px-4">Antigüedad laboral / pasividad y margen en recibo</td>
                    <td className="py-3 px-4">Muy aceptada en viviendas anuales</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">CGN (Contaduría)</th>
                    <td className="py-3 px-4">Funcionarios públicos y jubilados estatales</td>
                    <td className="py-3 px-4">Descuento por nómina habilitado</td>
                    <td className="py-3 px-4">Alta aceptación en casas y aptos</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Porto Seguro / SURA / Mapfre</th>
                    <td className="py-3 px-4">Dependientes, independientes y empresas</td>
                    <td className="py-3 px-4">Comprobantes de ingreso y evaluación crediticia</td>
                    <td className="py-3 px-4">Ágil para vivienda y locales comerciales</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Santander / FIDECIU</th>
                    <td className="py-3 px-4">Clientes bancarios y arrendatarios calificados</td>
                    <td className="py-3 px-4">Aprobación previa de la aseguradora o banco</td>
                    <td className="py-3 px-4">Alternativa habitual en alquileres recientes</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Depósito BHU</th>
                    <td className="py-3 px-4">Quienes disponen de ahorro líquido</td>
                    <td className="py-3 px-4">Equivalente habitual a 5 meses (vivienda)</td>
                    <td className="py-3 px-4">Se custodia en el banco hasta el cierre</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Régimen LUC (Ley 19.889)</th>
                    <td className="py-3 px-4">Contratos de libre acuerdo entre partes</td>
                    <td className="py-3 px-4">Conformidad expresa del propietario e inquilino</td>
                    <td className="py-3 px-4">Requiere contrato notarial claro e inventario</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-black text-[#5E1754]">
                  Convenio oficial Círculo Policial de San José
                </p>
                <p className="text-xs text-slate-700">
                  {SITE_COMMERCIAL_DATA.circuloPolicialDiscount} en nuevos contratos de alquiler.
                </p>
              </div>
              <a
                href={SITE_SOCIAL_LINKS.circuloPolicialConvenio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#5E1754] hover:text-[#E85D04] whitespace-nowrap"
              >
                <span>Ver convenio oficial</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </section>

          {/* Sección 2 + Tabla 2 */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Quién paga cada gasto en un alquiler en Uruguay
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Separar con claridad las obligaciones del inquilino y del propietario evita malentendidos durante todo el contrato. Esta tabla resume la distribución habitual en contratos urbanos en San José de Mayo; siempre prevalece lo firmado en el documento final.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[520px]">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-extrabold">Concepto</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Responsable habitual</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Observación</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Alquiler mensual</th>
                    <td className="py-3 px-4">Inquilino</td>
                    <td className="py-3 px-4">Reajuste anual según índice pactado en el contrato</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">UTE, OSE e Internet</th>
                    <td className="py-3 px-4">Inquilino</td>
                    <td className="py-3 px-4">Se recomienda pasar servicios a nombre del inquilino</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Tributos domiciliarios y gastos comunes</th>
                    <td className="py-3 px-4">Inquilino</td>
                    <td className="py-3 px-4">Verificar si hay gastos comunes ordinarios o extraordinarios</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Contribución Inmobiliaria</th>
                    <td className="py-3 px-4">Propietario</td>
                    <td className="py-3 px-4">Impuesto departamental de la Intendencia de San José</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Impuesto de Primaria</th>
                    <td className="py-3 px-4">Propietario</td>
                    <td className="py-3 px-4">A cargo del titular registral del inmueble</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Reparaciones estructurales</th>
                    <td className="py-3 px-4">Propietario</td>
                    <td className="py-3 px-4">El mantenimiento por uso diario corresponde al inquilino</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Checklist */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Checklist antes de firmar tu contrato de alquiler
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Repasar estos cinco puntos el día previo a la firma protege tu garantía y te da previsibilidad desde el primer mes en la propiedad.
            </p>
            <ul className="space-y-3 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E85D04] flex-shrink-0 mt-1" />
                <span><strong>Pre-aprobación de garantía:</strong> Confirmá el monto máximo aprobado en ANDA, CGN o aseguradora antes de señar el inmueble.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E85D04] flex-shrink-0 mt-1" />
                <span><strong>Inventario fotográfico completo:</strong> Dejá registradas instalaciones eléctricas, griferías, aberturas y estado de pintura al entregar las llaves.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E85D04] flex-shrink-0 mt-1" />
                <span><strong>Lectura de medidores UTE y OSE:</strong> Tomá foto del estado de los contadores el día de ingreso para evitar cargos anteriores.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E85D04] flex-shrink-0 mt-1" />
                <span><strong>Plazo, reajuste y mascotas:</strong> Validá duración (1 o 2 años), índice de ajuste y si el inmueble acepta mascotas.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E85D04] flex-shrink-0 mt-1" />
                <span><strong>Asesoramiento notarial:</strong> Operá con nuestra escribana de confianza o con tu escribano particular para mayor tranquilidad.</span>
              </li>
            </ul>
          </section>

          {/* FAQs */}
          <section className="pt-2">
            <FaqAccordion
              items={FAQS}
              title="Preguntas frecuentes"
              subtitle="Dudas habituales sobre garantías, costos y contratos de alquiler en San José de Mayo."
            />
          </section>

          {/* CTAs internos */}
          <section className="bg-gradient-to-r from-[#5E1754] to-[#43123C] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-xl sm:text-2xl font-black">
                ¿Buscás alquilar o querés poner tu propiedad en administración?
              </h2>
              <p className="text-sm text-purple-100">
                Consultá la cartera actualizada de alquileres en San José de Mayo o escribile directo a Daniel Montaño.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Link
                href="/alquileres-san-jose-de-mayo"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#5E1754] font-black text-xs sm:text-sm px-5 py-3 rounded-xl hover:bg-amber-50 transition-colors whitespace-nowrap"
              >
                <Key className="w-4 h-4" />
                <span>Ver alquileres</span>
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
