import React from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { getAllProperties, getCachedProperties, findPropertyBySlugOrPrevious } from '@/lib/propertiesStore';
import { generatePropertyMetadata, generatePropertyJsonLd, getPillarPageForProperty } from '@/utils/seo';
import { MONTAÑO_WHATSAPP_PHONE, buildGeneralWhatsAppLink, buildPropertyWhatsAppLink } from '@/utils/whatsapp';
import { GOOGLE_MAPS_STATS } from '@/data/reviewsAndDemands';
import {
  buildClosureSocialCaptureCopy,
  isClosedOrReservedStatus,
} from '@/components/admin/flyer-templates/closurePresets';
import { MapPin, Bed, Bath, Maximize2, Car, Building, CheckCircle2, MessageCircle, ArrowLeft, ShieldCheck, Share2, Compass, Trees, Droplets, FileCheck, Landmark, ArrowLeftRight, Wifi, Flame, Zap, Dog, Waves, LayoutGrid, Milestone, DollarSign, Layers, Star, Calendar } from 'lucide-react';
import { PropertyMapWrapper } from '@/components/PropertyMapWrapper';
import { SharePropertyModal } from '@/components/SharePropertyModal';
import { PropertyGallery } from '@/components/PropertyGallery';
import { PropertyDescriptionRenderer } from '@/components/PropertyDescriptionRenderer';
import { PropertyCard } from '@/components/PropertyCard';
import { MortgageSimulator } from '@/components/calculators/MortgageSimulator';
import { BuyerSearchCapture } from '@/components/BuyerSearchCapture';
import PropertyBreadcrumbs from '@/components/seo/PropertyBreadcrumbs';
import { PropertyTracker } from '@/components/analytics/PropertyTracker';
import { WhatsAppTrackButton } from '@/components/analytics/WhatsAppTrackButton';
import { OwnerCaptureBanner } from '@/components/OwnerCaptureBanner';

interface PropertyDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// ISR (Incremental Static Regeneration): Revalida en Edge cada 24 horas (86.400s)
// y de forma inmediata ante modificaciones vía On-Demand Tag/Path Revalidation
export const revalidate = 86400;

// Pre-renderizado estático completo durante el build de GitHub / Vercel
export async function generateStaticParams() {
  const properties = await getAllProperties();
  return properties.map((p) => ({
    slug: p.slug,
  }));
}

// Generación automática de Metadata SEO para Google y Redes Sociales desde Data Cache
export async function generateMetadata({ params }: PropertyDetailPageProps) {
  const resolvedParams = await params;
  const requestedSlug = resolvedParams.slug;
  const result = await findPropertyBySlugOrPrevious(requestedSlug);
  if (!result) return {};
  if (result.isPrevious || result.property.slug !== requestedSlug) {
    permanentRedirect(`/propiedad/${result.property.slug}`);
  }
  return generatePropertyMetadata(result.property);
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const resolvedParams = await params;
  const requestedSlug = resolvedParams.slug;
  const result = await findPropertyBySlugOrPrevious(requestedSlug);

  if (!result) {
    notFound();
  }

  // Si la URL consultada es un slug anterior o fue encontrada por ID,
  // ejecutar redirección permanente 301/308 al slug canónico actual
  if (result.isPrevious || result.property.slug !== requestedSlug) {
    permanentRedirect(`/propiedad/${result.property.slug}`);
  }

  const property = result.property;
  const jsonLd = generatePropertyJsonLd(property);
  const whatsappUrl = buildPropertyWhatsAppLink(property);
  const mainImage = property.images.find((img) => img.isMain) || property.images[0];

  const isSoldOrRented = property.status === 'vendido' || property.status === 'alquilado';
  const isReserved = property.status === 'reservado';
  const isClosedOrReserved = isClosedOrReservedStatus(property.status);
  const closureCapture = isClosedOrReserved ? buildClosureSocialCaptureCopy(property) : null;
  const ownerClosureWaUrl = closureCapture
    ? buildGeneralWhatsAppLink(closureCapture.ownerWhatsAppSubject)
    : '';

  const isBankEligible = Boolean(
    property.legalCertainties?.bankCreditEligible || property.features?.bankCreditEligible
  );
  const canShowMortgageSimulator =
    property.operation === 'venta' &&
    property.status !== 'vendido' &&
    isBankEligible &&
    property.price.currency === 'USD' &&
    property.price.amount > 0 &&
    property.price.priceMode !== 'consultar' &&
    property.price.priceMode !== 'reservado' &&
    property.price.priceMode !== 'oculto';

  const baseSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.inmobiliariamontano.uy';
  const propertyCanonicalUrl = `${baseSiteUrl}/propiedad/${property.slug}`;
  const visitWhatsappUrl = `https://wa.me/${MONTAÑO_WHATSAPP_PHONE}?text=${encodeURIComponent(
    `Hola Daniel, quiero agendar una visita presencial para la propiedad Ref. #${property.codeRef} (${property.title}).\n\n🔗 ${propertyCanonicalUrl}\n¿Qué días y horarios tenés disponibles?`
  )}`;
  const bankWhatsappUrl = `https://wa.me/${MONTAÑO_WHATSAPP_PHONE}?text=${encodeURIComponent(
    `Hola Daniel, quiero consultar para comprar con crédito bancario la propiedad Ref. #${property.codeRef} (${property.title}).\n\n🔗 ${propertyCanonicalUrl}\n¿Me confirmás requisitos y documentación?`
  )}`;

  // Selección de hasta 3 propiedades similares disponibles en San José
  const catalogForSimilar = await getCachedProperties();
  const similarProperties = catalogForSimilar
    .filter(
      (p) =>
        p.id !== property.id &&
        (p.status === 'disponible' || p.status === 'oportunidad') &&
        p.operation !== 'busqueda'
    )
    .sort((a, b) => {
      const score = (item: typeof a) => {
        let s = 0;
        if (item.operation === property.operation) s += 100;
        if (item.category === property.category) s += 60;
        if (
          property.price.amount > 0 &&
          item.price.amount > 0 &&
          item.price.currency === property.price.currency
        ) {
          const ratio = Math.abs(item.price.amount - property.price.amount) / property.price.amount;
          s += Math.max(0, 30 - ratio * 30);
        }
        return s;
      };
      return score(b) - score(a);
    })
    .slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Inyección ÚNICA de Schema.org JSON-LD (@graph canónico) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
        <PropertyTracker propertyId={property.id} />
        
        {/* Navigation & Breadcrumbs */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <PropertyBreadcrumbs property={property} />
          <Link
            href="/"
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-600 hover:text-[#E85D04] transition-colors bg-white border border-slate-200 px-3.5 py-1.5 rounded-full shadow-xs mb-6 flex-shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al Catálogo</span>
          </Link>
        </div>

        {/* Banner de doble conversión cuando la propiedad está vendida, alquilada o reservada */}
        {closureCapture && (
          <div className="mb-6 p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-[#2D0B28] via-[#4A1142] to-[#23071F] text-white border border-[#FFB800]/35 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#E85D04] text-white font-black text-[11px] uppercase tracking-wider shadow-xs">
                    Propiedad {closureCapture.statusAdjective}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#FFD166] font-bold text-[11px]">
                    Operación Concretada • Alta Demanda
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-black leading-snug">
                  {closureCapture.ownerHeadline}
                </h2>
                <p className="text-xs sm:text-sm text-purple-100/90 font-medium leading-relaxed">
                  {closureCapture.ownerBody}
                </p>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 flex-shrink-0">
                <a
                  href={ownerClosureWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#E85D04] hover:bg-[#FF6B00] text-white text-xs sm:text-sm font-black px-4 py-3 rounded-2xl shadow-lg shadow-orange-950/30 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{closureCapture.ownerCtaLabel}</span>
                </a>
                <Link
                  href={closureCapture.ownerLandingHref}
                  className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-extrabold px-4 py-3 rounded-2xl transition-all"
                >
                  {closureCapture.ownerLandingLabel}
                </Link>
                <Link
                  href={getPillarPageForProperty(property).href}
                  className="inline-flex items-center justify-center bg-white text-[#5E1754] hover:bg-amber-50 text-xs font-black px-4 py-3 rounded-2xl transition-all"
                >
                  Ver disponibles similares
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Gallery & Description */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Interactive Image Gallery */}
            <PropertyGallery property={property} />

            {/* Title & Location Header */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4 text-left">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-[#E85D04]">
                    <MapPin className="w-4 h-4" />
                    <span>{property.location.neighborhood || property.location.address || property.location.city}</span>
                  </div>
                  <span className="font-mono text-xs font-extrabold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200/80">
                    Ref. #{property.codeRef}
                  </span>
                </div>
                <SharePropertyModal property={property} variant="button" />
              </div>

              {/* Exact Human Title Written by User */}
              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
                {property.title}
              </h1>

              {/* Price & Operation Status */}
              {property.price.priceMode === 'oculto' ? (
                property.operation === 'busqueda' ? (
                  <div className="flex items-center space-x-2 pt-2 border-t border-slate-100">
                    <span className="inline-flex items-center text-sm sm:text-base font-black text-[#5E1754] bg-[#5E1754]/8 border border-[#5E1754]/15 px-4 py-2 rounded-2xl">
                      🔍 Búsqueda activa para cliente comprador concreto
                    </span>
                  </div>
                ) : null
              ) : (
                <div className="flex items-baseline space-x-2 pt-2 border-t border-slate-100">
                  {property.price.priceMode === 'consultar' || property.price.amount === 0 ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center text-base sm:text-xl font-black text-white bg-[#5E1754] hover:bg-[#45103e] active:scale-95 px-6 py-2.5 rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer"
                    >
                      Consultar Precio
                    </a>
                  ) : property.price.priceMode === 'reservado' || isReserved ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center text-base sm:text-xl font-black text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 px-6 py-2.5 rounded-2xl shadow-2xs transition-all cursor-pointer"
                    >
                      {isReserved ? 'Inmueble Reservado' : 'Precio Reservado'}
                    </a>
                  ) : isSoldOrRented ? (
                    <span className="text-2xl sm:text-3xl font-black text-slate-400 line-through">
                      {property.price.currency === 'USD' ? 'USD' : 'UYU $'} {property.price.amount.toLocaleString('es-UY')}
                    </span>
                  ) : (
                    <span className="text-3xl sm:text-4xl font-black text-[#5E1754]">
                      {property.price.priceMode === 'desde' && <span className="text-lg font-extrabold text-slate-500 mr-2">Desde</span>}
                      {property.price.currency === 'USD' ? 'USD' : 'UYU $'} {property.price.amount.toLocaleString('es-UY')}
                      {property.operation === 'alquiler' && property.price.period && property.price.period !== 'total' && (
                        <span className="text-sm font-semibold text-slate-500"> / {property.price.period}</span>
                      )}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Exact Human Description Written by User */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4 text-left">
              <h3 className="text-lg sm:text-xl font-black text-[#5E1754]">Descripción de la Propiedad</h3>
              <PropertyDescriptionRenderer description={property.description} />
            </div>

            {/* Simulador Orientativo de Cuota Hipotecaria (solo en ventas USD aptas para banco con precio visible) */}
            {canShowMortgageSimulator && (
              <MortgageSimulator
                propertyPriceUsd={property.price.amount}
                propertyTitle={property.title}
                propertyCodeRef={property.codeRef}
                propertySlug={property.slug}
                propertyId={property.id}
              />
            )}

            {/* Interactive Map Section (Opcional - Oculto únicamente si hasLocation es false) */}
            {property.location.hasLocation !== false && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black text-[#5E1754] flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-[#E85D04]" />
                    <span>Ubicación & Entorno</span>
                  </h3>
                  <span className="text-xs font-semibold bg-purple-50 text-[#5E1754] px-3 py-1 rounded-full border border-purple-200">
                    {property.location.city || 'San José de Mayo'}
                  </span>
                </div>

                <PropertyMapWrapper
                  lat={property.location.coordinates?.lat ?? -34.3375}
                  lng={property.location.coordinates?.lng ?? -56.7136}
                  title={property.title}
                  neighborhood={property.location.neighborhood}
                  isExactLocation={property.location.isExactLocation}
                  radiusMeters={property.location.radiusMeters}
                />
              </div>
            )}

            {/* Quantitative Features & Badges */}
            {(() => {
              const f = property.features || {};
              const hasAnyFeature = Boolean(
                (f.bedrooms && f.bedrooms > 0) ||
                (f.bathrooms && f.bathrooms > 0) ||
                (f.floors && f.floors > 1) ||
                (f.builtAreaM2 && f.builtAreaM2 > 0) ||
                (f.plotAreaM2 && f.plotAreaM2 > 0) ||
                f.hectaresAmount ||
                f.routeFrontage ||
                (f.frontMeters && f.frontMeters > 0) ||
                f.fractionable ||
                f.minFractionM2 ||
                (f.pricePerM2 && f.pricePerM2 > 0) ||
                f.soilTopography ||
                f.gatedPerimeter ||
                f.pavedStreet ||
                f.fondo ||
                f.garden ||
                f.patio ||
                f.barbacoa ||
                f.parrillero ||
                f.barbecue ||
                f.cochera ||
                f.carAccess ||
                f.cocheraTechada ||
                f.garage ||
                f.petFriendly ||
                f.oseWater ||
                f.uteElectric ||
                f.sanitation ||
                f.fiberOptic ||
                f.waterWellOrPond ||
                f.titlesUpToDate ||
                f.bankCreditEligible ||
                f.acceptsTradeIn ||
                f.phRegime ||
                f.perimeterFence ||
                f.securitySystem ||
                (f.coneatIndex && f.coneatIndex > 0) ||
                (property.guarantees && property.guarantees.length > 0)
              );

              if (!hasAnyFeature) return null;

              return (
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4 text-left">
                  <h3 className="text-lg font-black text-[#5E1754]">Características & Comodidades</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5 pt-2">
                {!!property.features.bedrooms && property.features.bedrooms > 0 && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Bed className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">{property.features.bedrooms} Dormitorios</span>
                  </div>
                )}
                {!!property.features.bathrooms && property.features.bathrooms > 0 && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Bath className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">{property.features.bathrooms} Baño/s</span>
                  </div>
                )}
                {!!property.features.floors && property.features.floors > 1 && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Building className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">{property.features.floors} Plantas</span>
                  </div>
                )}
                {!!property.features.builtAreaM2 && property.features.builtAreaM2 > 0 && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Building className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">{property.features.builtAreaM2} m² Edificados</span>
                  </div>
                )}
                {((property.features.plotAreaM2 && property.features.plotAreaM2 > 0) || property.features.hectaresAmount) && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">
                      {property.features.hectaresAmount
                        ? `${property.features.hectaresAmount.toLocaleString('es-UY')} Ha (${(property.features.plotAreaM2 || property.features.hectaresAmount * 10000).toLocaleString('es-UY')} m²)`
                        : property.features.isHectares || (property.features.plotAreaM2 && property.features.plotAreaM2 >= 10000)
                        ? `${((property.features.plotAreaM2 || 0) / 10000).toLocaleString('es-UY')} Ha (${(property.features.plotAreaM2 || 0).toLocaleString('es-UY')} m²)`
                        : `${(property.features.plotAreaM2 || 0).toLocaleString('es-UY')} m² Terreno`}
                    </span>
                  </div>
                )}
                {property.features.routeFrontage ? (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Milestone className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">{property.features.routeFrontage}</span>
                  </div>
                ) : !!property.features.frontMeters && property.features.frontMeters > 0 ? (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">{property.features.frontMeters}m de Frente</span>
                  </div>
                ) : null}
                {(property.features.fractionable || property.features.minFractionM2) && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <LayoutGrid className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">
                      Fraccionamiento {property.features.minFractionM2 ? `desde ${property.features.minFractionM2.toLocaleString('es-UY')} m²` : 'Adaptable'}
                    </span>
                  </div>
                )}
                {!!property.features.pricePerM2 && property.features.pricePerM2 > 0 && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <DollarSign className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">USD {property.features.pricePerM2.toLocaleString('es-UY')} / {property.features.priceUnitType || 'm²'}</span>
                  </div>
                )}
                {!!property.features.soilTopography && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">{property.features.soilTopography}</span>
                  </div>
                )}
                {property.features.gatedPerimeter && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Predio Cerrado / Acceso Controlado</span>
                  </div>
                )}
                {property.features.pavedStreet && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Milestone className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Frente a Asfalto / Ruta</span>
                  </div>
                )}
                {(property.features.fondo || property.features.garden) && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Trees className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Fondo</span>
                  </div>
                )}
                {property.features.patio && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Trees className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Patio</span>
                  </div>
                )}
                {property.features.barbacoa && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Flame className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Barbacoa</span>
                  </div>
                )}
                {(property.features.parrillero || property.features.barbecue) && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Flame className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Parrillero</span>
                  </div>
                )}
                {(property.features.cochera || (property.features.carAccess && !property.features.cocheraTechada && !property.features.garage)) && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Car className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Cochera</span>
                  </div>
                )}
                {(property.features.cocheraTechada || property.features.garage) && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Car className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Cochera Techada</span>
                  </div>
                )}
                {property.features.petFriendly && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Dog className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Acepta Mascotas</span>
                  </div>
                )}
                {property.features.oseWater && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Droplets className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Agua Corriente (OSE)</span>
                  </div>
                )}
                {property.features.uteElectric && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Luz Eléctrica (UTE)</span>
                  </div>
                )}
                {property.features.sanitation && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Droplets className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Saneamiento</span>
                  </div>
                )}
                {property.features.fiberOptic && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Wifi className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Fibra Óptica</span>
                  </div>
                )}
                {property.features.waterWellOrPond && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Droplets className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Pozo / Tajamar</span>
                  </div>
                )}
                {property.features.titlesUpToDate && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <FileCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Títulos al Día</span>
                  </div>
                )}
                {property.features.bankCreditEligible && (
                  <Link
                    href="/casas-aptas-para-banco-san-jose"
                    title="Ver todas las propiedades aptas para préstamo bancario en San José"
                    className="flex items-center space-x-2.5 sm:space-x-3 bg-purple-50/70 hover:bg-purple-100 border border-purple-200/90 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-[#5E1754] hover:text-[#e85d04] shadow-2xs transition-all group"
                  >
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754] text-white flex-shrink-0 group-hover:bg-[#e85d04] transition-colors">
                      <Landmark className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Apta Crédito Bancario →</span>
                  </Link>
                )}
                {property.features.acceptsTradeIn && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <ArrowLeftRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Acepta Permuta</span>
                  </div>
                )}
                {property.features.phRegime && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Building className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Régimen de PH</span>
                  </div>
                )}
                {property.features.perimeterFence && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Cerco Perimetral / Rejas</span>
                  </div>
                )}
                {property.features.securitySystem && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">Alarma / Seguridad</span>
                  </div>
                )}
                {!!property.features.coneatIndex && property.features.coneatIndex > 0 && (
                  <div className="flex items-center space-x-2.5 sm:space-x-3 bg-slate-50 border border-slate-200/80 p-2.5 sm:p-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                    <span className="p-1.5 sm:p-2 rounded-xl bg-[#5E1754]/10 text-[#5E1754] flex-shrink-0">
                      <Trees className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <span className="truncate">CONEAT {property.features.coneatIndex}</span>
                  </div>
                )}
              </div>

              {property.guarantees && property.guarantees.length > 0 && (
                <div className="pt-4 border-t border-slate-100">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3.5">
                    Garantías de Alquiler Aceptadas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {property.guarantees.map((g) => (
                      <span key={g} className="bg-slate-50 text-slate-800 font-extrabold text-xs px-3.5 py-2 rounded-xl border border-slate-200/80 shadow-2xs flex items-center space-x-2">
                        <ShieldCheck className="w-4 h-4 text-[#5E1754]" />
                        <span>Garantía {g}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
              );
            })()}
          </div>

          {/* Right Column: Sticky Advisor Contact Card (Daniel Montaño) */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-purple-100 shadow-xl space-y-5 text-center">
              
              {/* Advisor Profile Header */}
              <div className="flex flex-col items-center space-y-3">
                {/* Circular Profile Photo with Orange Ring */}
                <div className="relative group">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden ring-4 ring-[#E85D04]/20 border-2 border-[#E85D04] shadow-lg transition-transform duration-300 group-hover:scale-105 bg-slate-100">
                    <img
                      src="/daniel-montano.webp"
                      alt="Daniel Montaño — Director & Asesor Inmobiliario"
                      className="w-full h-full object-cover object-[center_28%] scale-105 transition-transform duration-300"
                    />
                  </div>
                  {/* Pulsing Green Online Status Badge */}
                  <span className="absolute bottom-1 right-1.5 flex h-4.5 w-4.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-emerald-500 border-2 border-white shadow-sm"></span>
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-black text-slate-900 leading-tight">Daniel Montaño</h3>
                  <p className="text-xs font-semibold text-slate-500 mt-0.5">Director & Asesor Inmobiliario</p>
                </div>

                {/* Sello de reputación en Google (sin mostrar cantidad de reseñas) */}
                <a
                  href={GOOGLE_MAPS_STATS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-200/90 text-amber-950 text-[11px] font-black px-3.5 py-1.5 rounded-full shadow-2xs transition-colors"
                  title="Ver perfil oficial en Google Maps"
                >
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" aria-hidden="true" />
                  <span>{GOOGLE_MAPS_STATS.ratingValue.toFixed(1)} en Google</span>
                </a>
              </div>

              {/* Primary CTA Button */}
              <WhatsAppTrackButton
                propertyId={property.id}
                whatsappUrl={whatsappUrl}
                className="w-full bg-[#E85D04] hover:bg-[#FF8500] active:scale-95 text-white font-black py-3.5 px-5 rounded-2xl shadow-lg hover:shadow-orange-500/30 transition-all flex items-center justify-center space-x-2.5 text-xs sm:text-sm group cursor-pointer"
              >
                {property.operation === 'busqueda' || property.price.priceMode === 'oculto' ? (
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 fill-current text-white flex-shrink-0 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
                    </svg>
                    <span className="truncate">Ofrecer mi Propiedad por WhatsApp</span>
                  </div>
                ) : property.price.priceMode === 'consultar' || property.price.amount === 0 ? (
                  <span>Consultar Precio</span>
                ) : property.price.priceMode === 'reservado' ? (
                  <span>Solicitar Información Confidencial</span>
                ) : (
                  <>
                    <svg className="w-5 h-5 fill-current text-white flex-shrink-0 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
                    </svg>
                    <span className="truncate">Consultar a Daniel por WhatsApp</span>
                  </>
                )}
              </WhatsAppTrackButton>

              {/* Micro-CTAs de baja fricción */}
              {!isClosedOrReserved && property.operation !== 'busqueda' && (
                <div className="grid grid-cols-1 gap-2">
                  <a
                    href={visitWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center space-x-2 bg-slate-50 hover:bg-purple-50 text-[#5E1754] border border-purple-200/80 font-extrabold text-xs py-2.5 px-4 rounded-xl transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#E85D04]" />
                    <span>Agendar visita presencial</span>
                  </a>
                  {isBankEligible && property.operation === 'venta' && (
                    <a
                      href={bankWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center space-x-2 bg-purple-50/80 hover:bg-purple-100 text-[#5E1754] border border-purple-200 font-extrabold text-xs py-2.5 px-4 rounded-xl transition-colors"
                    >
                      <Landmark className="w-3.5 h-3.5 text-[#5E1754]" />
                      <span>Consultar compra con banco</span>
                    </a>
                  )}
                </div>
              )}

              {/* Secondary Backup Action: Share Property Button */}
              <div className="pt-5 mt-2 border-t border-slate-100 flex justify-center">
                <SharePropertyModal property={property} variant="button" />
              </div>

            </div>

          </div>

        </div>

        {/* Propiedades similares disponibles en San José */}
        {similarProperties.length > 0 && (
          <section
            aria-label="Propiedades similares disponibles en San José"
            className="mt-10 space-y-5 text-left"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200/80 pb-3">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#E85D04]">
                  Alternativas en San José
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Propiedades similares disponibles en San José
                </h2>
              </div>
              <Link
                href={getPillarPageForProperty(property).href}
                className="text-xs font-extrabold text-[#5E1754] hover:text-[#E85D04] transition-colors"
              >
                Ver más opciones →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarProperties.map((sim, idx) => (
                <PropertyCard key={sim.id} property={sim} index={idx} />
              ))}
            </div>
          </section>
        )}

        {/* Captura de demanda compradora / inquilina */}
        <div className="mt-10">
          <BuyerSearchCapture
            variant={isClosedOrReserved ? 'property-closed' : 'catalog'}
            defaultOperation={property.operation === 'alquiler' ? 'alquiler' : 'venta'}
          />
        </div>

        {/* Banner de Captación Cruzada para Propietarios (Flyer Cuadrado Oficial) */}
        <div className="mt-10">
          <OwnerCaptureBanner
            variant="property-detail"
            currentCity={property.location.city || 'San José de Mayo'}
          />
        </div>

        {/* Enlace sutil para volver al catálogo general */}
        <div className="mt-8 pt-6 border-t border-slate-200/80 flex items-center justify-between">
          <Link
            href="/#catalogo"
            className="inline-flex items-center space-x-2 text-xs sm:text-sm font-extrabold text-[#5E1754] hover:text-[#E85D04] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Volver a ver todas las propiedades</span>
          </Link>
        </div>
      </main>

      {/* Sticky Bottom CTA Bar for Mobile Screens (< 1024px / lg:hidden) with iOS Safe Area Inset */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200/80 p-2.5 sm:p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-2xl flex items-center justify-between gap-2.5 animate-slideUp">
        <div className="flex items-center space-x-2.5 overflow-hidden text-left pl-1">
          <div className="w-10 h-10 rounded-full border-2 border-[#E85D04] overflow-hidden flex-shrink-0">
            <img
              src="/daniel-montano.webp"
              alt="Daniel Montaño"
              className="w-full h-full object-cover object-[center_28%] scale-105"
            />
          </div>
          <div className="overflow-hidden">
            <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]">
              Ref. #{property.codeRef}
            </span>
            <span className="block text-sm sm:text-base font-black text-[#5E1754] leading-tight truncate">
              {property.price.priceMode === 'oculto' ? (
                property.operation === 'busqueda' ? 'Pedido para Cliente' : 'Publicación'
              ) : property.price.priceMode === 'consultar' || property.price.amount === 0 ? (
                'Consultar Precio'
              ) : property.price.priceMode === 'reservado' ? (
                '🔒 Precio Reservado'
              ) : (
                <>
                  {property.price.priceMode === 'desde' && <span className="text-xs text-slate-500 font-bold mr-1">Desde</span>}
                  {property.price.currency === 'USD' ? 'USD' : 'UYU $'} {property.price.amount.toLocaleString('es-UY')}
                  {property.operation === 'alquiler' && property.price.period && property.price.period !== 'total' && (
                    <span className="text-[10px] sm:text-xs font-semibold text-slate-500"> / {property.price.period}</span>
                  )}
                </>
              )}
            </span>
          </div>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 bg-[#E85D04] hover:bg-[#FF8500] active:scale-95 text-white font-black text-xs py-2.5 px-4 rounded-xl shadow-md flex items-center justify-center transition-all"
        >
          {property.operation === 'busqueda' || property.price.priceMode === 'oculto' ? (
            <span>Ofrecer Inmueble</span>
          ) : property.price.priceMode === 'consultar' || property.price.amount === 0 ? (
            <span>Consultar Precio</span>
          ) : property.price.priceMode === 'reservado' ? (
            <span>Consultar</span>
          ) : (
            <div className="flex items-center space-x-1.5">
              <svg className="w-4 h-4 fill-current text-white flex-shrink-0" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
              </svg>
              <span>Consultar</span>
            </div>
          )}
        </a>
      </div>

      <Footer />
    </div>
  );
}
