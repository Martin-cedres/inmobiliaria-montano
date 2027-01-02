import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { FaqAccordion, FaqItem } from '@/components/ui/FaqAccordion';
import { DepartmentInterlinking } from '@/components/seo/DepartmentInterlinking';
import { SellerCostCalculator } from '@/components/calculators/SellerCostCalculator';
import { AppraisalPageForm } from '@/components/appraisal/AppraisalPageForm';
import { GoogleReviewsSection } from '@/components/GoogleReviewsSection';
import { buildGeneralWhatsAppLink } from '@/utils/whatsapp';
import { SITE_BASE_URL, SITE_COMMERCIAL_DATA, SITE_NAP } from '@/lib/constants/site-data';
import {
  ChevronRight,
  BookOpen,
  Calendar,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  ExternalLink,
  Scale,
  Calculator,
} from 'lucide-react';

const PAGE_PATH = '/guia-vender-propiedad-san-jose-gastos-irpf-itp';
const PAGE_URL = `${SITE_BASE_URL}${PAGE_PATH}`;
const DGI_URL = 'https://www.gub.uy/direccion-general-impositiva/';
const CATASTRO_URL =
  'https://www.gub.uy/ministerio-economia-finanzas/direccion-nacional-catastro';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Gastos al Vender una Casa en Uruguay y San José: ITP, IRPF y Calculadora',
  description:
    'Calculá ITP (2%), IRPF (12% real o 1,8% ficto), exoneración por vivienda permanente y comisión inmobiliaria al vender en San José. Guía práctica y calculadora.',
  keywords: [
    'gastos al vender casa uruguay',
    'cuanto cuesta vender una casa en uruguay',
    'irpf venta inmueble uruguay ficto 1.8',
    'itp vendedor uruguay catastro',
    'exoneracion irpf vivienda permanente uruguay',
    'comision inmobiliaria venta uruguay',
    'vender casa dueño directo vs inmobiliaria san jose',
    'calculadora gastos venta inmueble uruguay',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Gastos al Vender una Casa en Uruguay y San José: ITP, IRPF y Calculadora | Inmobiliaria Montaño',
    description:
      'Calculá tus impuestos y neto estimado al vender tu propiedad en San José con alícuotas vigentes de DGI/Catastro y tasación real de mercado sin costo.',
    url: PAGE_URL,
    siteName: SITE_NAP.brandName,
    locale: 'es_UY',
    type: 'article',
    images: [
      {
        url: `${SITE_BASE_URL}/images/placa-gastos-vender-uruguay.jpg`,
        width: 1200,
        height: 900,
        alt: 'Placa oficial Inmobiliaria Montaño — Guía de gastos ITP e IRPF y calculadora al vender en Uruguay',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gastos al Vender una Casa en Uruguay y San José: ITP, IRPF y Calculadora',
    description:
      'ITP 2%, IRPF 12% vs ficto 1,8%, exoneración por vivienda permanente y calculadora interactiva.',
    images: [`${SITE_BASE_URL}/images/placa-gastos-vender-uruguay.jpg`],
  },
};

const FAQS: FaqItem[] = [
  {
    question: '¿Cuánto paga el vendedor de ITP en Uruguay?',
    answer:
      'A la parte vendedora le corresponde el 2% de Impuesto a las Trasmisiones Patrimoniales (ITP) calculado sobre el valor real catastral fijado por la Dirección Nacional de Catastro. Como el valor catastral suele ser menor al precio de mercado, el escribano actúa como agente de retención y calcula el monto exacto con la cédula catastral vigente.',
  },
  {
    question: '¿Cuándo puedo usar el IRPF ficto del 1,8% y cuándo es obligatorio el criterio real?',
    answer:
      'El criterio ficto (12% sobre el 15% del mayor entre precio de venta y valor catastral, equivalente a 1,8%) solo aplica a inmuebles adquiridos antes del 1° de julio de 2007. Si la propiedad se compró desde esa fecha en adelante, es obligatorio liquidar por criterio real: 12% sobre la ganancia neta (precio menos costo actualizado por UI, ITP y mejoras declaradas con BPS).',
  },
  {
    question: '¿Cómo funciona la exoneración de IRPF por vivienda permanente?',
    answer:
      'El Art. 27 lit. L del Título 7 (T.O. 2023) permite exonerar el IRPF si se cumplen juntas estas condiciones: precio de venta no mayor a 1.200.000 UI, reinversión de al menos el 50% en una nueva vivienda permanente dentro de los 12 meses y valor de la nueva vivienda de hasta 1.800.000 UI. El escribano igualmente retiene al escriturar y luego se solicita la devolución ante DGI (Formulario 5700).',
  },
  {
    question: '¿La comisión inmobiliaria se paga por adelantado o al vender?',
    answer:
      'En Inmobiliaria Montaño no cobramos adelantos, gastos de cartelería ni mensualidades por publicar. El arancel profesional habitual de plaza (3% + IVA, equivalente a 3,66%) se abona únicamente cuando la venta se concreta y escritura.',
  },
  {
    question: '¿Qué pasa si la casa tiene deudas de Contribución, Primaria o BPS?',
    answer:
      'Para otorgar la escritura de compraventa, el escribano exige certificados al día o retiene del precio de venta los saldos pendientes de Contribución Inmobiliaria, Impuesto de Primaria y aportes de BPS si existieran obras declarables. Revisar esto antes de publicar evita frenos al momento de recibir una seña o un crédito bancario.',
  },
];

export default function GuiaVenderGastosPage() {
  const whatsappUrl = buildGeneralWhatsAppLink('vender');

  const schemaJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${PAGE_URL}#article`,
        isPartOf: { '@id': `${SITE_BASE_URL}/#website` },
        headline: 'Gastos al Vender una Casa en Uruguay y San José: ITP, IRPF y Calculadora',
        description:
          'Guía práctica con calculadora interactiva de ITP (2%), IRPF (12% real o 1,8% ficto), exoneración por vivienda permanente, honorarios y comparativa dueño directo vs inmobiliaria.',
        url: PAGE_URL,
        inLanguage: 'es-UY',
        datePublished: '2027-01-01T00:00:00.000Z',
        dateModified: '2027-01-01T00:00:00.000Z',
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
            name: 'Vender Propiedad en San José',
            item: `${SITE_BASE_URL}/vender-propiedad-san-jose`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Guía de Gastos ITP e IRPF',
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
        {/* Hero Answer-First */}
        <section className="bg-gradient-to-br from-[#191024] via-[#2D0B28] to-[#5E1754] text-white py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-1.5 text-xs text-purple-200">
                <Link href="/" className="hover:text-white">Inicio</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <Link href="/vender-propiedad-san-jose" className="hover:text-white">Vender mi Propiedad</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-amber-300 font-semibold">Gastos ITP e IRPF</span>
              </nav>

              <span className="inline-flex items-center space-x-2 bg-white/10 border border-white/15 px-3.5 py-1 rounded-full text-xs font-bold text-amber-300">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Guía para Propietarios Vendedores • Uruguay</span>
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Gastos al Vender una Casa en Uruguay y San José: ITP, IRPF y Calculadora
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-100 leading-relaxed">
                Al vender una propiedad en Uruguay, el propietario debe prever tres conceptos principales: <strong>ITP (2% sobre valor catastral)</strong>, <strong>IRPF por incrementos patrimoniales (1,8% ficto para compras anteriores al 1/7/2007 o 12% sobre la ganancia real si se compró después)</strong> y los <strong>honorarios inmobiliarios habituales (3% + IVA al escriturar)</strong>. Abajo podés simular tu neto aproximado y pedir una tasación real de mercado en {SITE_COMMERCIAL_DATA.appraisalTurnaround}.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#calculadora-gastos-venta"
                  className="inline-flex items-center space-x-2 bg-[#E85D04] hover:bg-[#FF8500] text-white font-black text-xs sm:text-sm px-5 py-3 rounded-xl shadow-lg transition-all"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Usar la Calculadora</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all"
                >
                  <PhoneCall className="w-4 h-4 text-amber-300" />
                  <span>Pedir Tasación Sin Costo</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-purple-200 pt-2">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-300" />
                  Actualizado: Enero 2027
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                  Por {SITE_NAP.director} ({SITE_NAP.brandName})
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20">
                <Image
                  src="/images/placa-gastos-vender-uruguay.jpg"
                  alt="Diseño de Inmobiliaria Montaño: guía y calculadora de gastos ITP e IRPF al vender una propiedad en Uruguay"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 440px"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12">
          {/* Calculadora interactiva */}
          <SellerCostCalculator />

          {/* Tabla 1: Desglose impositivo y gastos reales del vendedor */}
          <section className="space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl font-black text-[#5E1754]">
              ¿Qué impuestos y gastos paga el vendedor en Uruguay?
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Los impuestos nacionales (ITP e IRPF) los retiene directamente el escribano el día de la firma de la escritura y se vierten a la DGI. Los honorarios inmobiliarios se abonan únicamente si se concreta la operación y no existen cargos previos por publicar con Inmobiliaria Montaño.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[620px]">
                <thead className="bg-[#5E1754] text-white">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-extrabold">Concepto</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Alícuota / Base de cálculo</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Cuándo y cómo se paga</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">ITP (Parte vendedora)</th>
                    <td className="py-3 px-4">2% sobre el valor real fijado por Catastro</td>
                    <td className="py-3 px-4">Retenido por escribano al escriturar</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">IRPF — Criterio ficto</th>
                    <td className="py-3 px-4">1,8% efectivo (12% × 15%) s/ mayor entre precio y catastro</td>
                    <td className="py-3 px-4">Solo compras anteriores al 1/7/2007</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">IRPF — Criterio real</th>
                    <td className="py-3 px-4">12% sobre ganancia neta (precio − costo UI − ITP − mejoras BPS)</td>
                    <td className="py-3 px-4">Obligatorio desde el 1/7/2007</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Honorarios inmobiliarios</th>
                    <td className="py-3 px-4">3% + IVA (3,66% total) — estándar de plaza</td>
                    <td className="py-3 px-4">Solo al concretar y escriturar la venta</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Saldos y deudas del padrón</th>
                    <td className="py-3 px-4">Contribución, Primaria, BPS o gastos comunes pendientes</td>
                    <td className="py-3 px-4">Se regularizan o descuentan al cierre</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-[#5E1754] pt-1">
              <a
                href={DGI_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                <span>Fuente oficial: DGI Uruguay</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={CATASTRO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                <span>Fuente oficial: Dirección Nacional de Catastro</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </section>

          {/* Bloque exoneración vivienda permanente */}
          <section className="bg-purple-50/70 border border-purple-200 rounded-3xl p-6 sm:p-8 space-y-3 text-left">
            <h2 className="text-xl sm:text-2xl font-black text-[#5E1754] flex items-center gap-2">
              <Scale className="w-5 h-5 text-[#E85D04] flex-shrink-0" />
              <span>Exoneración de IRPF por vivienda permanente (Art. 27 lit. L, T.O. 2023)</span>
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Si vendés tu casa habitación para comprar otra vivienda permanente, la normativa de DGI contempla la exoneración del IRPF por incrementos patrimoniales siempre que se cumplan <strong>todas estas condiciones en simultáneo</strong>:
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700 list-disc pl-5">
              <li><strong>Tope de precio de venta:</strong> la operación no puede superar las <strong>1.200.000 UI</strong> (en condominios aplica proporcionalmente a cada cuota parte).</li>
              <li><strong>Reinversión mínima:</strong> al menos el <strong>50% del monto de la venta</strong> debe destinarse a comprar la nueva vivienda permanente.</li>
              <li><strong>Plazo máximo:</strong> no pueden pasar más de <strong>12 meses</strong> entre la venta (o promesa) y la compra (o promesa) de la nueva vivienda.</li>
              <li><strong>Tope de compra nueva:</strong> el valor de la nueva vivienda no puede superar las <strong>1.800.000 UI</strong>.</li>
            </ul>
            <p className="text-xs text-slate-600 pt-1">
              Nota práctica: el escribano igual realiza la retención al escriturar y luego se tramita la devolución ante DGI con el Formulario 5700. Confirmá siempre tu situación puntual con tu escribano.
            </p>
          </section>

          {/* Tabla 2: Dueño directo vs Inmobiliaria Montaño */}
          <section className="space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl font-black text-[#5E1754]">
              Vender dueño directo vs. vender con Inmobiliaria Montaño
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Publicar por cuenta propia ahorra la comisión inmobiliaria, pero te deja a cargo de fijar el precio, filtrar curiosos, coordinar visitas y validar si el comprador califica para banco. Compará qué cambia en la práctica en San José:
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[600px]">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-extrabold">Etapa de la venta</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Dueño directo</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Con Inmobiliaria Montaño</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Precio de salida</th>
                    <td className="py-3 px-4">Estimación propia o precios publicados</td>
                    <td className="py-3 px-4">Tasación real en {SITE_COMMERCIAL_DATA.appraisalTurnaround} comparando ventas de tu zona</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Filtro de interesados</th>
                    <td className="py-3 px-4">Atención directa a llamadas, mensajes y curiosos</td>
                    <td className="py-3 px-4">Calificación previa (contado o crédito BHU/privados)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Visibilidad digital</th>
                    <td className="py-3 px-4">Publicación individual en portales</td>
                    <td className="py-3 px-4">Web SEO/GEO, compradores en espera y redes</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Revisión documental</th>
                    <td className="py-3 px-4">Se descubre recién al conseguir escribano</td>
                    <td className="py-3 px-4">Revisión previa de planos, BPS y títulos (escribana de confianza o propia)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Costo si no se vende</th>
                    <td className="py-3 px-4">Tiempo y avisos pagos perdidos</td>
                    <td className="py-3 px-4">USD 0 (honorarios 3% + IVA solo al escriturar)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Checklist documental */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4 text-left">
            <h2 className="text-xl sm:text-2xl font-black text-[#5E1754]">
              Checklist de documentos para vender sin demoras en San José
            </h2>
            <p className="text-sm text-slate-600">
              Tener estos papeles ordenados desde el primer día acelera tanto ventas al contado como operaciones con crédito hipotecario.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
              {[
                ['Cédula de identidad y estado civil', 'de todos los titulares registrales o herederos.'],
                ['Número de padrón catastral', 'y última cédula catastral para estimar ITP.'],
                ['Planos de mensura o construcción', 'inscriptos en Catastro y coincidentes con lo edificado.'],
                ['Contribución Inmobiliaria y Primaria', 'recibos al día (o detalle de saldo a regularizar).'],
                ['Situación de BPS', 'si hubo obras recientes o ampliaciones.'],
                ['Títulos o declaratoria de herederos', 'para confirmar la cadena de titularidad y el criterio de IRPF.'],
              ].map(([lead, rest]) => (
                <li key={lead} className="flex items-start space-x-2.5 bg-slate-50 p-3.5 rounded-xl border border-slate-200/70">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>{lead}:</strong> {rest}
                  </span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/vender-propiedad-heredada-sucesion-san-jose"
                className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-black text-[#5E1754] hover:text-[#E85D04] transition-colors"
              >
                <span>¿La propiedad viene de una herencia o sucesión? Ver guía específica</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* Reseñas sin cantidad visible */}
          <GoogleReviewsSection compact className="!px-0 !max-w-none" />

          {/* Formulario directo */}
          <AppraisalPageForm
            defaultOperation="venta"
            badgeText="Evaluación Gratuita"
            titleText="Pedí tu tasación real de mercado y revisamos tus números"
            subtitleText="Daniel Montaño te responde en menos de 24 horas con trato directo y confidencial."
            sourcePage={PAGE_PATH}
          />

          {/* FAQs */}
          <section className="space-y-4 text-left">
            <FaqAccordion
              items={FAQS}
              title="Preguntas frecuentes sobre gastos al vender en Uruguay"
              subtitle="Respuestas claras sobre ITP, IRPF, vivienda permanente y honorarios."
            />
          </section>

          <DepartmentInterlinking currentPath={PAGE_PATH} />
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
