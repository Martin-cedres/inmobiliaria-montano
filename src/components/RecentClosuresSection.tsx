import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, MapPin, ArrowRight, Building2 } from 'lucide-react';
import { Property, PropertyCategory, PropertyStatus } from '@/types/property';
import { buildGeneralWhatsAppLink } from '@/utils/whatsapp';

interface RecentClosuresSectionProps {
  properties: Property[];
  defaultOperation?: 'venta' | 'alquiler';
  title?: string;
  subtitle?: string;
  ctaHref?: string;
  ctaLabel?: string;
  maxItems?: number;
}

const CATEGORY_LABELS: Record<PropertyCategory, string> = {
  todos: 'Propiedad',
  casa: 'Casa',
  apartamento: 'Apartamento',
  chacra: 'Chacra',
  deposito: 'Galpón',
  proyecto: 'Proyecto',
  terreno: 'Terreno',
  local: 'Local',
  modulo: 'Módulo',
  busqueda: 'Búsqueda',
};

const STATUS_BADGE: Partial<Record<PropertyStatus, { label: string; className: string }>> = {
  vendido: {
    label: 'VENDIDO',
    className: 'bg-[#5E1754] text-white',
  },
  alquilado: {
    label: 'ALQUILADO',
    className: 'bg-emerald-700 text-white',
  },
  reservado: {
    label: 'RESERVADO',
    className: 'bg-[#C2410C] text-white',
  },
};

function getClosurePriority(property: Property, defaultOperation?: 'venta' | 'alquiler'): number {
  if (defaultOperation === 'alquiler') {
    if (property.status === 'alquilado') return 0;
    if (property.status === 'reservado' && property.operation === 'alquiler') return 1;
    if (property.status === 'vendido') return 2;
    return 3;
  }

  if (defaultOperation === 'venta') {
    if (property.status === 'vendido') return 0;
    if (property.status === 'reservado' && property.operation === 'venta') return 1;
    if (property.status === 'alquilado') return 2;
    return 3;
  }

  if (property.status === 'vendido') return 0;
  if (property.status === 'alquilado') return 1;
  return 2;
}

function getGridClass(count: number): string {
  if (count === 1) return 'grid grid-cols-1 max-w-md mx-auto gap-5';
  if (count === 2) return 'grid grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto gap-5';
  if (count === 3) return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5';
  return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5';
}

export function RecentClosuresSection({
  properties,
  defaultOperation,
  title = 'Operaciones Recientes en San José',
  subtitle = 'Propiedades vendidas, alquiladas y reservadas recientemente con acompañamiento directo de Daniel Montaño.',
  ctaHref,
  ctaLabel = '¿Tenés una propiedad similar? Consultá ahora',
  maxItems = 4,
}: RecentClosuresSectionProps) {
  const closures = properties
    .filter(
      (p) => p.status === 'vendido' || p.status === 'alquilado' || p.status === 'reservado'
    )
    .sort((a, b) => {
      const priorityDiff =
        getClosurePriority(a, defaultOperation) - getClosurePriority(b, defaultOperation);
      if (priorityDiff !== 0) return priorityDiff;

      const dateA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
      const dateB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
      return dateB - dateA;
    })
    .slice(0, maxItems);

  if (closures.length === 0) {
    return null;
  }

  const isExternalCta = !ctaHref;
  const resolvedCtaHref =
    ctaHref || buildGeneralWhatsAppLink(defaultOperation === 'alquiler' ? 'alquilar_propiedad' : 'vender');

  return (
    <section
      aria-label="Operaciones recientes concretadas"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full"
    >
      <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/80 shadow-sm space-y-8">
        {/* Encabezado */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="inline-flex items-center space-x-1.5 bg-[#5E1754]/10 text-[#5E1754] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#E85D04]" />
            <span>Resultados Reales en San José</span>
          </span>

          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {title}
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Grilla de cierres */}
        <div className={getGridClass(closures.length)}>
          {closures.map((prop) => {
            const mainImage = prop.images?.find((img) => img.isMain) || prop.images?.[0];
            const imageSrc =
              mainImage?.webpUrl || mainImage?.blobUrl || mainImage?.thumbnailUrl || '';
            const badge = STATUS_BADGE[prop.status] || {
              label: prop.status.toUpperCase(),
              className: 'bg-slate-800 text-white',
            };
            const categoryLabel = CATEGORY_LABELS[prop.category] || 'Propiedad';
            const locationText = [prop.location.neighborhood, prop.location.city]
              .filter(Boolean)
              .join(', ');

            return (
              <Link
                key={prop.id}
                href={`/propiedad/${prop.slug}`}
                prefetch={false}
                className="group flex flex-col bg-slate-50 rounded-2xl border border-slate-200/80 overflow-hidden hover:border-[#5E1754]/40 hover:shadow-md transition-all"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#2D0B28] to-[#5E1754]">
                  {imageSrc ? (
                    <Image
                      src={imageSrc}
                      alt={mainImage?.altText || prop.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/70">
                      <Building2 className="w-10 h-10" />
                    </div>
                  )}

                  {/* Badges superiores */}
                  <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                    <span className="text-[10px] font-bold bg-white/90 text-slate-900 px-2 py-0.5 rounded-full shadow-sm backdrop-blur-xs">
                      {categoryLabel}
                    </span>
                  </div>
                </div>

                <div className="p-4 flex flex-col flex-grow justify-between gap-3 text-left">
                  <div className="space-y-1.5">
                    {locationText && (
                      <div className="flex items-center space-x-1 text-[11px] font-semibold text-slate-500">
                        <MapPin className="w-3.5 h-3.5 text-[#E85D04] flex-shrink-0" />
                        <span className="truncate">{locationText}</span>
                      </div>
                    )}
                    <h3 className="font-extrabold text-sm text-slate-900 leading-snug line-clamp-2 group-hover:text-[#5E1754] transition-colors">
                      {prop.title}
                    </h3>
                  </div>

                  <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-[#5E1754]">
                    <span>Ver ficha</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Barra de conversión inferior */}
        <div className="bg-gradient-to-r from-[#2D0B28] via-[#43123C] to-[#5E1754] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
          <p className="text-xs sm:text-sm font-semibold text-purple-100 text-center sm:text-left">
            Nos quedaron compradores e inquilinos calificados buscando opciones similares en San José.
          </p>

          <a
            href={resolvedCtaHref}
            target={isExternalCta ? '_blank' : undefined}
            rel={isExternalCta ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center justify-center space-x-2 bg-[#C2410C] hover:bg-[#9A3412] active:scale-95 text-white font-black text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all whitespace-nowrap flex-shrink-0"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-4 h-4 text-amber-300" />
          </a>
        </div>
      </div>
    </section>
  );
}
