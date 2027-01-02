import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { FaqAccordion, FaqItem } from '@/components/ui/FaqAccordion';
import { DepartmentInterlinking } from '@/components/seo/DepartmentInterlinking';
import { ActiveDemandBoard } from '@/components/ActiveDemandBoard';
import { AppraisalPageForm } from '@/components/appraisal/AppraisalPageForm';
import { GoogleReviewsSection } from '@/components/GoogleReviewsSection';
import { buildGeneralWhatsAppLink } from '@/utils/whatsapp';
import { SITE_BASE_URL, SITE_COMMERCIAL_DATA, SITE_NAP } from '@/lib/constants/site-data';
import {
  ChevronRight,
  MapPin,
  Calendar,
  ShieldCheck,
  PhoneCall,
  ArrowRight,
  Calculator,
  CheckCircle2,
} from 'lucide-react';

const PAGE_PATH = '/vender-y-tasar-propiedad-libertad-ciudad-del-plata';
const PAGE_URL = `${SITE_BASE_URL}${PAGE_PATH}`;

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Vender o Tasar Propiedad en Libertad, Ciudad del Plata y Kiyú | Ruta 1',
  description:
    '¿Querés vender o tasar tu casa, terreno o chacra en Libertad, Ciudad del Plata, Rafael Perazza, Kiyú o Ecilda Paullier? Tasación real de mercado en 24-48 hs con Daniel Montaño.',
  keywords: [
    'vender casa libertad san jose',
    'tasaciones libertad san jose',
    'vender propiedad ciudad del plata',
    'tasaciones ciudad del plata playa pascual',
    'vender terreno kiyu san jose',
    'tasar chacra ruta 1 san jose',
    'inmobiliaria ecilda paullier rafael perazza',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Vender o Tasar en Libertad, Ciudad del Plata y Kiyú | Inmobiliaria Montaño',
    description:
      'Captación y tasación real de mercado en todo el eje Ruta 1 de San José: Libertad, Ciudad del Plata, Rafael Perazza, Kiyú y Ecilda Paullier.',
    url: PAGE_URL,
    siteName: SITE_NAP.brandName,
    locale: 'es_UY',
    type: 'website',
    images: [
      {
        url: `${SITE_BASE_URL}/images/placa-ruta1-libertad-kiyu.jpg`,
        width: 1200,
        height: 900,
        alt: 'Placa oficial Inmobiliaria Montaño — Vender o tasar en Ruta 1: Libertad, Ciudad del Plata y Kiyú',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vender o Tasar en Libertad, Ciudad del Plata y Kiyú | Ruta 1',
    description:
      'Tasación real de mercado en 24-48 hs sin costo inicial al vender. Atención directa de Daniel Montaño.',
    images: [`${SITE_BASE_URL}/images/placa-ruta1-libertad-kiyu.jpg`],
  },
};

const FAQS: FaqItem[] = [
  {
    question: '¿Realizan tasaciones presenciales en Libertad, Ciudad del Plata y Kiyú?',
    answer:
      'Sí. Coordinamos visitas presenciales desde nuestra base en San José de Mayo hacia todo el corredor de Ruta 1: Libertad, Ciudad del Plata (Playa Pascual, Delta del Tigre, Santa Mónica), Rafael Perazza, Puntas de Valdez, Kiyú y Ecilda Paullier.',
  },
  {
    question: '¿Qué tipo de propiedades tienen más consultas en el eje Ruta 1?',
    answer:
      'En Libertad y Ciudad del Plata hay demanda sostenida de casas de 2 y 3 dormitorios (especialmente aptas para crédito bancario), solares nivelados y galpones/locales logísticos. En Kiyú y zonas cercanas a Ruta 1 se consultan terrenos y chacras con buen acceso.',
  },
  {
    question: '¿Cuánto cuesta publicar o tasar mi propiedad en el corredor Ruta 1?',
    answer:
      `No cobramos costos iniciales por tasar ni por publicar. Entregamos el informe comparativo de mercado en ${SITE_COMMERCIAL_DATA.appraisalTurnaround} y los honorarios habituales (3% + IVA) se abonan únicamente al escriturar la venta.`,
  },
  {
    question: '¿Atienden propietarios que viven en Montevideo y tienen una casa o terreno en San José?',
    answer:
      'Sí. Coordinamos relevamiento presencial, envío de informe comparativo de mercado por WhatsApp o correo, filtro de compradores y acompañamiento notarial completo para que no tengas que viajar ante cada consulta.',
  },
  {
    question: '¿Puedo vender si mi propiedad no es apta para banco todavía?',
    answer:
      'Sí. Evaluamos junto a nuestra escribana o tu escribano si conviene comercializarla para compradores al contado / financiación directa o si existe una regularización simple para habilitar crédito hipotecario y ampliar el universo de compradores.',
  },
];

export default function VenderRuta1Page() {
  const whatsappUrl = buildGeneralWhatsAppLink('vender');

  const schemaJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${PAGE_URL}#service`,
        name: 'Tasación y Venta de Propiedades en Libertad, Ciudad del Plata y Kiyú (Ruta 1, San José)',
        serviceType: 'Real estate appraisal and property listing',
        description:
          'Tasaciones reales de mercado en 24-48 hs y comercialización de casas, terrenos, chacras y locales en el corredor Ruta 1 del departamento de San José.',
        provider: {
          '@type': 'RealEstateAgent',
          '@id': `${SITE_BASE_URL}/#organization`,
          name: SITE_NAP.brandName,
        },
        areaServed: [
          { '@type': 'City', name: 'Libertad, San José, Uruguay' },
          { '@type': 'City', name: 'Ciudad del Plata, San José, Uruguay' },
          { '@type': 'Place', name: 'Kiyú, San José, Uruguay' },
          { '@type': 'City', name: 'Rafael Perazza, San José, Uruguay' },
          { '@type': 'City', name: 'Ecilda Paullier, San José, Uruguay' },
          { '@type': 'Place', name: 'Puntas de Valdez, San José, Uruguay' },
        ],
        url: PAGE_URL,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_BASE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Vender mi Propiedad',
            item: `${SITE_BASE_URL}/vender-propiedad-san-jose`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Libertad, Ciudad del Plata y Kiyú',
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
                <span className="text-amber-300 font-semibold">Eje Ruta 1</span>
              </nav>

              <span className="inline-flex items-center space-x-2 bg-amber-400/15 border border-amber-400/30 px-3.5 py-1 rounded-full text-xs font-bold text-amber-300">
                <MapPin className="w-3.5 h-3.5" />
                <span>Corredor Ruta 1 • Departamento de San José</span>
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Vender o Tasar tu Propiedad en Libertad, Ciudad del Plata y Kiyú
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-100 leading-relaxed">
                Cubrimos todo el eje de Ruta 1 en San José —Libertad, Ciudad del Plata, Rafael Perazza, Kiyú, Puntas de Valdez y Ecilda Paullier— con <strong>tasación real de mercado (comparando ventas y oferta real de la zona) en {SITE_COMMERCIAL_DATA.appraisalTurnaround} sin costo inicial</strong>, difusión digital optimizada para Google e IA y atención directa de Daniel Montaño desde San José de Mayo.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#formulario-ruta1"
                  className="inline-flex items-center space-x-2 bg-[#E85D04] hover:bg-[#FF8500] text-white font-black text-xs sm:text-sm px-5 py-3 rounded-xl shadow-lg transition-all"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Pedir Tasación en Ruta 1</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all"
                >
                  <PhoneCall className="w-4 h-4 text-amber-300" />
                  <span>Hablar con Daniel por WhatsApp</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-purple-200 pt-2">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-300" />
                  Actualizado: Enero 2027
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                  Sin adelantos ni exclusividad abusiva
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20">
                <Image
                  src="/images/placa-ruta1-libertad-kiyu.jpg"
                  alt="Diseño de Inmobiliaria Montaño: tasación y venta en corredor Ruta 1 (Libertad, Ciudad del Plata, Kiyú, Rafael Perazza y Ecilda Paullier)"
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
          {/* Tabla 1: Localidades del eje Ruta 1 */}
          <section className="space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl font-black text-[#5E1754]">
              Localidades cubiertas en el corredor Ruta 1 de San José
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Evaluamos cada zona por sus propios comparables reales: no se tasa igual una casa céntrica en Libertad que un solar costero en Kiyú o una fracción con acceso a Ruta 1 cerca de Montevideo.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[620px]">
                <thead className="bg-[#5E1754] text-white">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-extrabold">Localidad</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Perfil principal</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Tipologías más demandadas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Libertad</th>
                    <td className="py-3 px-4">Ciudad residencial y agroindustrial (CP 80100)</td>
                    <td className="py-3 px-4">Casas 2–3 dormitorios, solares urbanos, galpones</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Ciudad del Plata</th>
                    <td className="py-3 px-4">Playa Pascual, Delta del Tigre, Santa Mónica (CP 80500)</td>
                    <td className="py-3 px-4">Vivienda permanente, primera casa, locales sobre ruta</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Kiyú</th>
                    <td className="py-3 px-4">Balneario sobre el Río de la Plata (CP 80102)</td>
                    <td className="py-3 px-4">Casas de descanso o permanentes, terrenos con servicios</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Rafael Perazza</th>
                    <td className="py-3 px-4">Villa residencial y acceso a Kiyú (CP 80101)</td>
                    <td className="py-3 px-4">Casas con terreno amplio, solares, chacras cercanas</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Puntas de Valdez</th>
                    <td className="py-3 px-4">Eje productivo sobre Ruta 1 km 61 (CP 80104)</td>
                    <td className="py-3 px-4">Chacras, fracciones rurales y vivienda familiar</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Ecilda Paullier</th>
                    <td className="py-3 px-4">Eje oeste Rutas 1 y 11 (CP 80200)</td>
                    <td className="py-3 px-4">Casas, terrenos y fracciones agropecuarias</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Tabla 2: Qué incluye la comercialización */}
          <section className="space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl font-black text-[#5E1754]">
              ¿Qué incluye la tasación y venta con Inmobiliaria Montaño?
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Combinamos atención local directa con una plataforma web rápida e indexada en Google y asistentes de IA para que tu inmueble llegue tanto a compradores del departamento como a quienes se mudan desde Montevideo.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[600px]">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-extrabold">Servicio incluido</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Detalle</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Costo inicial</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Tasación presencial de mercado</th>
                    <td className="py-3 px-4">Análisis de comparables y estado edilicio en {SITE_COMMERCIAL_DATA.appraisalTurnaround}</td>
                    <td className="py-3 px-4 font-bold text-emerald-700">Sin costo</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Publicación y ficha técnica</th>
                    <td className="py-3 px-4">Web propia optimizada para Google/IA, mapa y difusión en redes</td>
                    <td className="py-3 px-4 font-bold text-emerald-700">Sin costo</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Filtro de compradores</th>
                    <td className="py-3 px-4">Verificación de fondos propios o aptitud para crédito bancario</td>
                    <td className="py-3 px-4 font-bold text-emerald-700">Incluido</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Acompañamiento notarial</th>
                    <td className="py-3 px-4">{SITE_COMMERCIAL_DATA.notarialNote}</td>
                    <td className="py-3 px-4 font-bold text-slate-700">3% + IVA al escriturar</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
              <div className="flex items-start space-x-2.5 text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                <span>
                  <strong>¿Querés saber cuánto te queda limpio antes de publicar?</strong> Calculá ITP, IRPF y honorarios al instante.
                </span>
              </div>
              <Link
                href="/guia-vender-propiedad-san-jose-gastos-irpf-itp"
                className="inline-flex items-center space-x-1.5 font-black text-[#5E1754] hover:text-[#E85D04] transition-colors"
              >
                <span>Ir a la calculadora de venta</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>

        {/* Demanda activa de compra */}
        <ActiveDemandBoard
          defaultFilter="venta"
          title="Perfiles de compradores que buscan en San José y Ruta 1"
          subtitle="Si tu propiedad en Libertad, Ciudad del Plata, Kiyú o Ecilda Paullier encaja con alguno de estos perfiles, consultalo directo con Daniel Montaño."
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-12">
          <section id="formulario-ruta1" className="scroll-mt-24">
            <AppraisalPageForm
              defaultOperation="venta"
              badgeText="Tasación Eje Ruta 1"
              titleText="Cotizá la venta o tasación de tu propiedad en Ruta 1"
              subtitleText="Indicá si estás en Libertad, Ciudad del Plata, Kiyú, Rafael Perazza o Ecilda Paullier."
              submitText="Solicitar tasación en Ruta 1"
              sourcePage={PAGE_PATH}
            />
          </section>

          <GoogleReviewsSection compact className="!px-0 !max-w-none" />

          <FaqAccordion
            items={FAQS}
            title="Preguntas frecuentes sobre vender o tasar en Ruta 1"
            subtitle="Respuestas claras para propietarios de Libertad, Ciudad del Plata, Kiyú y alrededores."
          />

          <DepartmentInterlinking currentPath={PAGE_PATH} />
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
