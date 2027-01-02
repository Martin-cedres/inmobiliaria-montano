'use client';

import React, { useState } from 'react';
import { BellRing, ArrowRight, CheckCircle2 } from 'lucide-react';
import { MONTAÑO_WHATSAPP_PHONE } from '@/utils/whatsapp';
import { trackWhatsappClick } from '@/utils/telemetry';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';

interface BuyerSearchCaptureProps {
  variant?: 'catalog' | 'property-closed' | 'empty-filter';
  defaultOperation?: 'venta' | 'alquiler';
  className?: string;
}

export const BuyerSearchCapture: React.FC<BuyerSearchCaptureProps> = ({
  variant = 'catalog',
  defaultOperation = 'venta',
  className = '',
}) => {
  const [operation, setOperation] = useState<'venta' | 'alquiler'>(defaultOperation);
  const [propertyType, setPropertyType] = useState<string>('Casa');
  const [budget, setBudget] = useState<string>('');
  const [preference, setPreference] = useState<string>('2 dormitorios');
  const [zone, setZone] = useState<string>('');

  const heading =
    variant === 'property-closed'
      ? '¿Te quedaste sin esta propiedad? Avisame qué buscás'
      : variant === 'empty-filter'
        ? 'Hoy no hay una publicación exacta con esos filtros'
        : '¿No encontraste tu propiedad? Dejanos lo que buscás';

  const description =
    variant === 'property-closed'
      ? 'Te anotamos en nuestra lista prioritaria de San José y te avisamos por WhatsApp antes de publicar opciones similares.'
      : 'Contanos tu presupuesto y zona en San José. Daniel Montaño te avisa directamente cuando ingrese un inmueble que encaje con tu búsqueda.';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    trackWhatsappClick({
      buttonPosition: 'catalog_card',
      pagePath: typeof window !== 'undefined' ? window.location.pathname : '/',
    });

    const opText = operation === 'alquiler' ? 'Alquilar' : 'Comprar';
    const message = `Hola Daniel, quiero dejar registrada mi búsqueda personalizada en San José:\n- Operación: ${opText}\n- Tipo: ${propertyType}\n- Preferencia: ${preference}${budget.trim() ? `\n- Presupuesto aprox.: ${budget.trim()}` : ''}${zone.trim() ? `\n- Zona / Barrio: ${zone.trim()}` : ''}\n\n¿Me avisás si tenés o ingresa algo similar?`;

    const waUrl = `https://wa.me/${MONTAÑO_WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      aria-label="Registrar búsqueda personalizada de propiedad en San José"
      className={`bg-gradient-to-br from-purple-50 via-white to-orange-50/60 rounded-3xl p-6 sm:p-8 border border-purple-200/80 shadow-sm text-left ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 space-y-2.5">
          <span className="inline-flex items-center space-x-1.5 bg-[#5E1754]/10 text-[#5E1754] border border-[#5E1754]/15 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider">
            <BellRing className="w-3.5 h-3.5 text-[#E85D04]" />
            <span>Búsqueda Personalizada</span>
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
            {heading}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {description}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-bold text-slate-600 pt-1">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Sin costo ni compromiso
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Trato directo por WhatsApp
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <div>
              <label
                htmlFor={`buyer-op-${variant}`}
                className="block text-[10px] font-extrabold uppercase text-slate-600 mb-1"
              >
                Operación
              </label>
              <select
                id={`buyer-op-${variant}`}
                value={operation}
                onChange={(e) => setOperation(e.target.value as 'venta' | 'alquiler')}
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5E1754]"
              >
                <option value="venta">Comprar</option>
                <option value="alquiler">Alquilar</option>
              </select>
            </div>

            <div>
              <label
                htmlFor={`buyer-type-${variant}`}
                className="block text-[10px] font-extrabold uppercase text-slate-600 mb-1"
              >
                Tipo
              </label>
              <select
                id={`buyer-type-${variant}`}
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5E1754]"
              >
                <option value="Casa">Casa</option>
                <option value="Apartamento">Apartamento</option>
                <option value="Terreno">Terreno / Solar</option>
                <option value="Chacra">Chacra / Campo</option>
                <option value="Local">Local / Galpón</option>
              </select>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <label
                htmlFor={`buyer-pref-${variant}`}
                className="block text-[10px] font-extrabold uppercase text-slate-600 mb-1"
              >
                Preferencia
              </label>
              <select
                id={`buyer-pref-${variant}`}
                value={preference}
                onChange={(e) => setPreference(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5E1754]"
              >
                <option value="1 dormitorio">1 dormitorio</option>
                <option value="2 dormitorios">2 dormitorios</option>
                <option value="3+ dormitorios">3+ dormitorios</option>
                <option value="Apta para banco">Apta para banco</option>
                <option value="Con patio o fondo">Con patio / fondo</option>
                <option value="Indistinto">Indistinto</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label
                htmlFor={`buyer-budget-${variant}`}
                className="block text-[10px] font-extrabold uppercase text-slate-600 mb-1"
              >
                Presupuesto aproximado
              </label>
              <input
                id={`buyer-budget-${variant}`}
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder={operation === 'alquiler' ? 'ej. hasta $U 22.000/mes' : 'ej. hasta USD 130.000'}
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5E1754]"
              />
            </div>

            <div>
              <label
                htmlFor={`buyer-zone-${variant}`}
                className="block text-[10px] font-extrabold uppercase text-slate-600 mb-1"
              >
                Zona o barrio preferido
              </label>
              <input
                id={`buyer-zone-${variant}`}
                type="text"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                placeholder="ej. Centro, Molino, Libertad..."
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5E1754]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-[#5E1754] hover:bg-[#43123C] active:scale-95 text-white font-black text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md transition-all cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-300 flex-shrink-0" />
            <span>Avisarme por WhatsApp antes de publicar</span>
            <ArrowRight className="w-4 h-4 flex-shrink-0" />
          </button>
        </form>
      </div>
    </section>
  );
};
