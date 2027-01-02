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
  Scale,
  ShieldCheck,
  Calendar,
  PhoneCall,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileCheck,
} from 'lucide-react';

const PAGE_PATH = '/vender-propiedad-heredada-sucesion-san-jose';
const PAGE_URL = `${SITE_BASE_URL}${PAGE_PATH}`;
const DGI_URL = 'https://www.gub.uy/direccion-general-impositiva/';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Vender Propiedad Heredada o en Sucesión en San José | Tasación Imparcial',
  description:
    '¿Heredaste una casa, terreno o chacra en San José? Tasación real e imparcial de mercado en 24-48 hs, guía de IRPF heredado y venta en sucesión o tracto abreviado.',
  keywords: [
    'vender casa heredada san jose',
    'vender propiedad en sucesion uruguay',
    'tasacion para sucesion san jose de mayo',
    'irpf venta propiedad heredada uruguay',
    'tracto abreviado venta sucesion uruguay',
    'tasar inmueble herencia san jose',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Vender Propiedad Heredada o en Sucesión en San José | Inmobiliaria Montaño',
    description:
      'Tasación imparcial para herederos, coordinación notarial flexible y guía clara de impuestos al vender un inmueble heredado en San José.',
    url: PAGE_URL,
    siteName: SITE_NAP.brandName,
    locale: 'es_UY',
    type: 'website',
    images: [
      {
        url: `${SITE_BASE_URL}/images/placa-propiedad-heredada-sucesion.jpg`,
        width: 1200,
        height: 900,
        alt: 'Placa oficial Inmobiliaria Montaño — Venta y tasación imparcial de propiedades heredadas y en sucesión en San José',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vender Propiedad Heredada o en Sucesión en San José',
    description:
      'Tasación real e imparcial de mercado en 24-48 hs y acompañamiento para familias y herederos en San José.',
    images: [`${SITE_BASE_URL}/images/placa-propiedad-heredada-sucesion.jpg`],
  },
};

const FAQS: FaqItem[] = [
  {
    question: '¿Se puede vender una propiedad si la sucesión todavía está en trámite?',
    answer:
      'En Uruguay suele coordinarse la firma mediante tracto abreviado o completando primero la declaratoria de herederos e inscripción registral antes de escriturar. Sí es posible tasar, publicar y recibir interesados mientras el escribano avanza con el expediente para no perder meses.',
  },
  {
    question: '¿Cómo se calcula el IRPF cuando se vende una casa heredada?',
    answer:
      'A efectos del IRPF por incrementos patrimoniales en Uruguay, no se toma la fecha en que se heredó el inmueble sino la fecha y valor en que lo compró originalmente la persona fallecida (causante). Si la compra original fue anterior al 1° de julio de 2007, los herederos pueden optar por el criterio ficto (1,8% efectivo). Conviene confirmarlo siempre con el escribano actuante.',
  },
  {
    question: '¿Qué pasa si somos varios herederos y no nos ponemos de acuerdo en el precio?',
    answer:
      'Realizamos una tasación real e imparcial por escrito, comparando operaciones reales cerradas en San José, para que todos los herederos cuenten con el mismo parámetro objetivo antes de publicar.',
  },
  {
    question: '¿Tengo que trabajar obligatoriamente con la escribana de la inmobiliaria?',
    answer:
      `No. ${SITE_COMMERCIAL_DATA.notarialNote}. Si la sucesión ya está iniciada con el escribano de la familia, coordinamos directamente con él todo el proceso de reserva y compraventa.`,
  },
  {
    question: '¿Tiene costo la tasación inicial si evaluamos vender?',
    answer:
      `No. La tasación comercial y el informe comparativo de precios de mercado se entregan en ${SITE_COMMERCIAL_DATA.appraisalTurnaround} y son sin costo para familias y propietarios que comercializan el inmueble con Inmobiliaria Montaño. Los honorarios (3% + IVA) se pagan únicamente al escriturar.`,
  },
];

export default function VenderSucesionPage() {
  const whatsappUrl = buildGeneralWhatsAppLink('vender');

  const schemaJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${PAGE_URL}#service`,
        name: 'Comercialización y Tasación de Propiedades Heredadas o en Sucesión en San José',
        serviceType: 'Real estate appraisal and sales for inherited properties',
        description:
          'Tasación real e imparcial de mercado en 24-48 hs y venta acompañada de casas, terrenos y chacras provenientes de sucesión en el departamento de San José, Uruguay.',
        provider: {
          '@type': 'RealEstateAgent',
          '@id': `${SITE_BASE_URL}/#organization`,
          name: SITE_NAP.brandName,
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Departamento de San José, Uruguay',
        },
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
            name: 'Propiedades Heredadas y Sucesión',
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
        <section className="bg-gradient-to-br from-[#2D0B28] via-[#43123C] to-[#5E1754] text-white py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-1.5 text-xs text-purple-200">
                <Link href="/" className="hover:text-white">Inicio</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <Link href="/vender-propiedad-san-jose" className="hover:text-white">Vender mi Propiedad</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-amber-300 font-semibold">Propiedades Heredadas</span>
              </nav>

              <span className="inline-flex items-center space-x-2 bg-amber-400/15 border border-amber-400/30 px-3.5 py-1 rounded-full text-xs font-bold text-amber-300">
                <Scale className="w-3.5 h-3.5" />
                <span>Familias y Herederos • San José, Uruguay</span>
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Vender una Propiedad Heredada o en Sucesión en San José
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-100 leading-relaxed">
                Para vender una casa, terreno o chacra heredada en San José necesitás un valor de mercado objetivo aceptado por todos los herederos y coordinar la documentación de la sucesión con escribano. En Inmobiliaria Montaño entregamos tasación real e imparcial de mercado (comparando ventas reales de tu zona) en {SITE_COMMERCIAL_DATA.appraisalTurnaround} y trabajamos tanto con tu escribano de familia como con nuestra escribana de confianza.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#formulario-sucesion"
                  className="inline-flex items-center space-x-2 bg-[#E85D04] hover:bg-[#FF8500] text-white font-black text-xs sm:text-sm px-5 py-3 rounded-xl shadow-lg transition-all"
                >
                  <FileCheck className="w-4 h-4" />
                  <span>Pedir Tasación para Herederos</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all"
                >
                  <PhoneCall className="w-4 h-4 text-amber-300" />
                  <span>Conversar con Daniel Montaño</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-purple-200 pt-2">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-300" />
                  Actualizado: Enero 2027
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                  Trato confidencial y directo
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20">
                <Image
                  src="/images/placa-propiedad-heredada-sucesion.jpg"
                  alt="Diseño de Inmobiliaria Montaño: tasación imparcial y venta de propiedades heredadas o en sucesión en San José"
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
          {/* Tabla 1: Escenarios habituales */}
          <section className="space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl font-black text-[#5E1754]">
              Escenarios habituales al vender un inmueble heredado en San José
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              No hace falta esperar meses con la casa cerrada para empezar a ordenar la venta. Según en qué etapa esté la sucesión, así coordinamos el trabajo junto al escribano:
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[620px]">
                <thead className="bg-[#5E1754] text-white">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-extrabold">Situación de la sucesión</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">¿Se puede publicar?</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Cómo avanzar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Sucesión finalizada e inscripta</th>
                    <td className="py-3 px-4 font-bold text-emerald-700">Sí, venta inmediata</td>
                    <td className="py-3 px-4">Lista para contado o crédito bancario (si planos y BPS están ok)</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Sucesión en trámite</th>
                    <td className="py-3 px-4 font-bold text-amber-700">Sí, con plazo previsto</td>
                    <td className="py-3 px-4">Publicación y reserva condicionada o tracto abreviado según escribano</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Varios herederos sin acuerdo de precio</th>
                    <td className="py-3 px-4 font-bold text-slate-700">Primero tasación</td>
                    <td className="py-3 px-4">Informe comparativo de ventas reales para fijar un rango objetivo para toda la familia</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Deudas de Contribución o Primaria</th>
                    <td className="py-3 px-4 font-bold text-amber-700">Sí, se descuenta al cierre</td>
                    <td className="py-3 px-4">Se liquida el saldo exacto con el escribano al momento de escriturar</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Tabla 2: Impacto del IRPF en herencias */}
          <section className="space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl font-black text-[#5E1754]">
              ¿Cómo se calcula el IRPF al vender una propiedad heredada?
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Para calcular el IRPF en Uruguay se considera la fecha y el valor en que compró originalmente la persona fallecida (causante), no la fecha de la herencia. Esto suele beneficiar a propiedades familiares antiguas con acceso al criterio ficto.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[600px]">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-extrabold">Compra original del causante</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Criterio IRPF aplicable</th>
                    <th scope="col" className="py-3 px-4 font-extrabold">Observación clave</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Anterior al 1/7/2007</th>
                    <td className="py-3 px-4">Opción ficto: 1,8% efectivo (12% × 15%)</td>
                    <td className="py-3 px-4">Suele ser más simple y económico en viviendas antiguas</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">Desde el 1/7/2007</th>
                    <td className="py-3 px-4">Criterio real: 12% sobre la ganancia neta</td>
                    <td className="py-3 px-4">Se descuenta costo actualizado por UI, ITP y mejoras con BPS</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-bold text-slate-900">ITP vendedor (aplica siempre)</th>
                    <td className="py-3 px-4">2% sobre el valor real catastral</td>
                    <td className="py-3 px-4">Retenido por escribano al otorgar la escritura de venta</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-[#5E1754]">
              <a
                href={DGI_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                <span>Referencia oficial: DGI Uruguay</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/guia-vender-propiedad-san-jose-gastos-irpf-itp"
                className="inline-flex items-center gap-1 hover:text-[#E85D04]"
              >
                <span>Ver guía completa de gastos ITP e IRPF</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>

          {/* Proceso en 4 pasos */}
          <section className="space-y-6 text-left">
            <h2 className="text-2xl sm:text-3xl font-black text-[#5E1754]">
              Cómo acompañamos a la familia en 4 pasos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                ['01', 'Reunión y visita', 'Conversamos con uno o todos los herederos (en persona o por videollamada) y relevamos la propiedad.'],
                ['02', 'Tasación real imparcial', `Entregamos rango real de mercado en ${SITE_COMMERCIAL_DATA.appraisalTurnaround} comparando ventas concretas de la zona.`],
                ['03', 'Coordinación notarial', 'Articulamos con tu escribano de familia o con nuestra escribana de confianza para ordenar papeles antes de reservar.'],
                ['04', 'Venta y cierre limpio', 'Filtramos compradores calificados (contado o banco) y acompañamos hasta la escritura y entrega de llaves.'],
              ].map(([num, heading, body]) => (
                <div
                  key={num}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-2.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-purple-50 text-[#5E1754] border border-purple-200 font-black text-xs flex items-center justify-center">
                    {num}
                  </div>
                  <h3 className="font-extrabold text-sm sm:text-base text-slate-900">{heading}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 flex items-start space-x-3 text-xs sm:text-sm text-slate-700">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <p>
                <strong>Atención si algún heredero vive en el exterior o Montevideo:</strong> coordinamos fotos, informes, actualizaciones y reservas de forma remota y transparente con Daniel Montaño.
              </p>
            </div>
          </section>

          {/* Calculadora preconfigurada en criterio ficto */}
          <SellerCostCalculator
            defaultRegime="ficto"
            title="Estimá los gastos de venta de la propiedad heredada"
            subtitle="Preconfigurada en criterio ficto (1,8%) para inmuebles comprados originalmente antes del 1/7/2007. Podés cambiarlo si la compra fue posterior."
          />

          {/* Formulario específico */}
          <section id="formulario-sucesion" className="scroll-mt-24">
            <AppraisalPageForm
              defaultOperation="venta"
              badgeText="Tasación para Sucesión"
              titleText="Solicitá una tasación imparcial para la familia"
              subtitleText="Confidencial, sin costo inicial y con respuesta en menos de 24 horas."
              submitText="Solicitar tasación por sucesión"
              sourcePage={PAGE_PATH}
            />
          </section>

          <GoogleReviewsSection compact className="!px-0 !max-w-none" />

          <FaqAccordion
            items={FAQS}
            title="Preguntas frecuentes sobre venta de inmuebles heredados"
            subtitle="Dudas comunes de familias y herederos en San José."
          />

          <DepartmentInterlinking currentPath={PAGE_PATH} />
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
