import React from 'react';
import Link from 'next/link';
import { Property } from '@/types/property';
import {
  MapPin,
  Compass,
  Building,
  Landmark,
  Calculator,
  ArrowRight,
  ShieldCheck,
  Home as HomeIcon,
  BookOpen,
} from 'lucide-react';
import { SAN_JOSE_LOCATIONS } from '@/data/locations';

interface DepartmentInterlinkingProps {
  property?: Property;
  currentPath?: string;
}

const COMMERCIAL_PILLARS = [
  {
    title: 'Casas en Venta en San José de Mayo',
    shortTitle: 'Casas en Venta',
    href: '/casas-en-venta-san-jose-de-mayo',
    icon: HomeIcon,
  },
  {
    title: 'Casas Aptas para Préstamo Bancario e Hipotecario',
    shortTitle: 'Aptas para Banco',
    href: '/casas-aptas-para-banco-san-jose',
    icon: Landmark,
  },
  {
    title: 'Alquileres Garantizados en San José de Mayo',
    shortTitle: 'Alquileres',
    href: '/alquileres-san-jose-de-mayo',
    icon: Building,
  },
  {
    title: 'Terrenos y Chacras en San José',
    shortTitle: 'Terrenos y Chacras',
    href: '/terrenos-y-chacras-san-jose',
    icon: Compass,
  },
  {
    title: 'Locales Comerciales y Galpones',
    shortTitle: 'Locales y Galpones',
    href: '/locales-comerciales-y-galpones-san-jose',
    icon: Landmark,
  },
  {
    title: 'Proyectos y Viviendas Modulares',
    shortTitle: 'Viviendas Modulares',
    href: '/proyectos-y-viviendas-modulares-san-jose',
    icon: Building,
  },
  {
    title: 'Tasaciones Oficiales con Daniel Montaño',
    shortTitle: 'Tasaciones Oficiales',
    href: '/tasaciones-san-jose-de-mayo',
    icon: Calculator,
  },
  {
    title: 'Vender mi Propiedad en San José',
    shortTitle: 'Vender Inmueble',
    href: '/vender-propiedad-san-jose',
    icon: ShieldCheck,
  },
  {
    title: 'Tasación imparcial y venta de inmuebles en sucesión',
    shortTitle: 'Vender Propiedad Heredada',
    href: '/vender-propiedad-heredada-sucesion-san-jose',
    icon: ShieldCheck,
  },
  {
    title: 'Vender o tasar en Libertad, Ciudad del Plata y Kiyú',
    shortTitle: 'Vender en Ruta 1',
    href: '/vender-y-tasar-propiedad-libertad-ciudad-del-plata',
    icon: MapPin,
  },
  {
    title: 'Alquilar y Administrar mi Propiedad en San José',
    shortTitle: 'Alquilar y Administrar',
    href: '/alquilar-mi-propiedad-san-jose',
    icon: ShieldCheck,
  },
  {
    title: 'Inversiones Inmobiliarias en San José',
    shortTitle: 'Inversiones y Renta',
    href: '/inversiones-inmobiliarias-san-jose',
    icon: Landmark,
  },
];

const GUIDES_AND_OBSERVATORY = [
  {
    title: 'Valores y precios de referencia reales del departamento',
    shortTitle: 'Observatorio de Precios',
    href: '/estadisticas-inmobiliarias-san-jose',
    icon: Calculator,
  },
  {
    title: 'Cómo se calcula el valor real de una propiedad en San José',
    shortTitle: 'Guía de Tasaciones',
    href: '/guia-tasacion-inmobiliaria-san-jose',
    icon: BookOpen,
  },
  {
    title: 'Requisitos, bancos y gastos para comprar con préstamo',
    shortTitle: 'Guía Crédito Bancario',
    href: '/guia-compra-propiedad-credito-bancario-uruguay',
    icon: Landmark,
  },
  {
    title: 'Garantías ANDA, CGN, Porto, SURA, BHU y régimen LUC',
    shortTitle: 'Guía de Alquileres y Garantías',
    href: '/guia-alquilar-san-jose-garantias-requisitos',
    icon: BookOpen,
  },
  {
    title: 'Perfil de barrios en San José de Mayo y localidades',
    shortTitle: 'Guía de Barrios y Zonas',
    href: '/guia-barrios-zonas-san-jose',
    icon: MapPin,
  },
  {
    title: 'Servicios, Índice CONEAT, padrón y costos de compra',
    shortTitle: 'Guía Terrenos y Chacras',
    href: '/guia-comprar-terrenos-chacras-san-jose',
    icon: Compass,
  },
  {
    title: 'Calculadora de ITP (2%), IRPF y honorarios al vender',
    shortTitle: 'Gastos al Vender (ITP/IRPF)',
    href: '/guia-vender-propiedad-san-jose-gastos-irpf-itp',
    icon: Calculator,
  },
  {
    title: 'Cobertura departamental completa de Inmobiliaria Montaño',
    shortTitle: 'Inmobiliaria San José',
    href: '/inmobiliaria-san-jose',
    icon: MapPin,
  },
];

export function DepartmentInterlinking({ property, currentPath = '' }: DepartmentInterlinkingProps) {
  const propertyCity = property?.location.city || 'San José de Mayo';

  const commercialItems = COMMERCIAL_PILLARS.filter((p) => p.href !== currentPath);
  const guideItems = GUIDES_AND_OBSERVATORY.filter((g) => g.href !== currentPath);

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-6 text-left my-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-[#E85D04]">
            Explorá el Mercado Inmobiliario
          </span>
          <h3 className="text-lg sm:text-xl font-black text-[#5E1754]">
            {property
              ? `Explorá más opciones en ${propertyCity} y el Departamento de San José`
              : 'Navegación Departamental e Inmuebles en San José'}
          </h3>
        </div>

        <Link
          prefetch={false}
          href="/propiedades-san-jose"
          className="inline-flex items-center space-x-1.5 text-xs font-black text-[#5E1754] hover:text-[#E85D04] transition-colors flex-shrink-0"
        >
          <span>Ver catálogo completo</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Subgrupo 1: Catálogos y Servicios Comerciales */}
      <div className="space-y-3">
        <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">
          Catálogos y Servicios Comerciales
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {commercialItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <Link
                key={item.href}
                prefetch={false}
                href={item.href}
                className="group p-3.5 rounded-2xl bg-slate-50 hover:bg-purple-50/60 border border-slate-200/80 hover:border-purple-200 transition-all flex items-start space-x-3"
              >
                <div className="p-2 rounded-xl bg-white group-hover:bg-[#5E1754] text-[#5E1754] group-hover:text-white border border-slate-200/60 group-hover:border-[#5E1754] transition-all shadow-2xs flex-shrink-0">
                  <IconComponent className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <span className="block text-xs sm:text-sm font-bold text-slate-800 group-hover:text-[#5E1754] transition-colors truncate">
                    {item.shortTitle}
                  </span>
                  <span className="block text-[11px] text-slate-500 line-clamp-1">
                    {item.title}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Subgrupo 2: Guías Inmobiliarias & Observatorio de San José */}
      <div className="space-y-3 pt-2 border-t border-slate-100">
        <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">
          Guías Inmobiliarias & Observatorio de San José
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {guideItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <Link
                key={item.href}
                prefetch={false}
                href={item.href}
                className="group p-3.5 rounded-2xl bg-purple-50/40 hover:bg-purple-50 border border-purple-100 hover:border-purple-300 transition-all flex items-start space-x-3"
              >
                <div className="p-2 rounded-xl bg-white group-hover:bg-[#E85D04] text-[#5E1754] group-hover:text-white border border-purple-100 group-hover:border-[#E85D04] transition-all shadow-2xs flex-shrink-0">
                  <IconComponent className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <span className="block text-xs sm:text-sm font-bold text-slate-800 group-hover:text-[#5E1754] transition-colors truncate">
                    {item.shortTitle}
                  </span>
                  <span className="block text-[11px] text-slate-500 line-clamp-1">
                    {item.title}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Cobertura territorial verificada */}
      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold text-slate-500 flex items-center space-x-1">
          <MapPin className="w-3.5 h-3.5 text-[#E85D04]" />
          <span>Localidades cubiertas:</span>
        </span>
        {SAN_JOSE_LOCATIONS.slice(0, 8).map((loc) => (
          <Link
            key={loc.slug}
            prefetch={false}
            href={`/propiedades-san-jose?ciudad=${encodeURIComponent(loc.name)}`}
            className="text-[11px] font-semibold text-slate-600 hover:text-[#5E1754] bg-slate-100 hover:bg-purple-100/60 px-2.5 py-1 rounded-lg transition-colors"
          >
            {loc.shortName}
          </Link>
        ))}
      </div>
    </section>
  );
}
