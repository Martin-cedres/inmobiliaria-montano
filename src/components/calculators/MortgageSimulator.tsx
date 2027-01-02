'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Landmark, Info, ArrowRight } from 'lucide-react';
import { MONTAÑO_WHATSAPP_PHONE } from '@/utils/whatsapp';
import { trackWhatsappClick } from '@/utils/telemetry';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';

interface MortgageSimulatorProps {
  propertyPriceUsd: number;
  propertyTitle: string;
  propertyCodeRef: string;
  propertySlug: string;
  propertyId: string;
}

const DOWN_PAYMENT_OPTIONS = [15, 20, 30, 40] as const;
const TERM_OPTIONS = [15, 20, 25] as const;
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.inmobiliariamontano.uy';

function formatUsd(amount: number): string {
  return `USD ${Math.round(amount).toLocaleString('es-UY')}`;
}

export const MortgageSimulator: React.FC<MortgageSimulatorProps> = ({
  propertyPriceUsd,
  propertyTitle,
  propertyCodeRef,
  propertySlug,
  propertyId,
}) => {
  const [downPaymentPct, setDownPaymentPct] = useState<number>(20);
  const [years, setYears] = useState<number>(20);
  const [teaPct, setTeaPct] = useState<number>(4.5);

  const calculation = useMemo(() => {
    const downPaymentUsd = propertyPriceUsd * (downPaymentPct / 100);
    const financedUsd = Math.max(0, propertyPriceUsd - downPaymentUsd);
    const monthlyRate = Math.pow(1 + teaPct / 100, 1 / 12) - 1;
    const totalMonths = years * 12;

    const monthlyPaymentUsd =
      monthlyRate > 0
        ? financedUsd * (monthlyRate / (1 - Math.pow(1 + monthlyRate, -totalMonths)))
        : financedUsd / totalMonths;

    // Referencia orientativa de gastos de compraventa (ITP 2% s/ catastro + escribano + comisión + tasación)
    const closingCostsLow = propertyPriceUsd * 0.08;
    const closingCostsHigh = propertyPriceUsd * 0.1;

    return {
      downPaymentUsd,
      financedUsd,
      monthlyPaymentUsd,
      closingCostsLow,
      closingCostsHigh,
      totalCashLow: downPaymentUsd + closingCostsLow,
      totalCashHigh: downPaymentUsd + closingCostsHigh,
    };
  }, [propertyPriceUsd, downPaymentPct, years, teaPct]);

  const propertyUrl = `${SITE_URL}/propiedad/${propertySlug}`;
  const whatsappMessage = `Hola Daniel, quiero consultar para comprar con crédito bancario la propiedad Ref. #${propertyCodeRef} (${propertyTitle} — ${formatUsd(propertyPriceUsd)}).\nSimulación orientativa:\n- Entrega inicial: ${downPaymentPct}% (${formatUsd(calculation.downPaymentUsd)})\n- Plazo: ${years} años\n- Tasa ref. en UI: ${teaPct.toFixed(2)}% TEA\n- Cuota equiv. aprox.: ${formatUsd(calculation.monthlyPaymentUsd)}/mes\n\n🔗 ${propertyUrl}\n¿Podemos coordinar una visita y revisar la aptitud bancaria?`;
  const whatsappUrl = `https://wa.me/${MONTAÑO_WHATSAPP_PHONE}?text=${encodeURIComponent(whatsappMessage)}`;

  const handleWhatsappClick = () => {
    trackWhatsappClick({
      buttonPosition: 'property',
      pagePath: `/propiedad/${propertySlug}`,
      property: undefined,
    });
    void propertyId;
  };

  return (
    <section
      aria-label="Simulador orientativo de cuota hipotecaria"
      className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-5 text-left"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center space-x-1.5 bg-purple-50 text-[#5E1754] border border-purple-200/80 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider">
            <Landmark className="w-3.5 h-3.5 text-[#E85D04]" />
            <span>Apta para Crédito Bancario</span>
          </span>
          <h3 className="text-lg sm:text-xl font-black text-slate-900">
            Simulador Orientativo de Cuota Hipotecaria
          </h3>
        </div>
        <Link
          href="/guia-compra-propiedad-credito-bancario-uruguay"
          className="text-xs font-bold text-[#5E1754] hover:text-[#E85D04] transition-colors whitespace-nowrap"
        >
          Ver requisitos y gastos →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Controles */}
        <div className="md:col-span-7 space-y-4">
          {/* Entrega inicial */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Entrega inicial ({downPaymentPct}%)</span>
              <span className="text-[#5E1754] tabular-nums">
                {formatUsd(calculation.downPaymentUsd)}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {DOWN_PAYMENT_OPTIONS.map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setDownPaymentPct(pct)}
                  className={`py-2 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                    downPaymentPct === pct
                      ? 'bg-[#5E1754] text-white border-[#5E1754]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#5E1754]/50'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          {/* Plazo */}
          <div className="space-y-1.5">
            <span className="block text-xs font-bold text-slate-700">Plazo estimado</span>
            <div className="grid grid-cols-3 gap-2">
              {TERM_OPTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setYears(term)}
                  className={`py-2 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                    years === term
                      ? 'bg-[#5E1754] text-white border-[#5E1754]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#5E1754]/50'
                  }`}
                >
                  {term} años
                </button>
              ))}
            </div>
          </div>

          {/* Tasa TEA editable */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <label htmlFor={`tea-range-${propertyCodeRef}`}>
                Tasa TEA referencial en UI
              </label>
              <span className="text-[#5E1754] font-black tabular-nums">
                {teaPct.toFixed(2)}%
              </span>
            </div>
            <input
              id={`tea-range-${propertyCodeRef}`}
              type="range"
              min={3.75}
              max={7.0}
              step={0.25}
              value={teaPct}
              onChange={(e) => setTeaPct(Number(e.target.value))}
              className="w-full accent-[#5E1754] cursor-pointer"
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setTeaPct(3.75)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                  teaPct === 3.75
                    ? 'bg-purple-100 text-[#5E1754] border-[#5E1754]/40'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-[#5E1754]/40'
                }`}
              >
                Ref. BHU (desde 3,75% UI)
              </button>
              <button
                type="button"
                onClick={() => setTeaPct(5.0)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                  teaPct === 5.0
                    ? 'bg-purple-100 text-[#5E1754] border-[#5E1754]/40'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-[#5E1754]/40'
                }`}
              >
                Ref. Bancos privados (~5,0% UI)
              </button>
            </div>
          </div>
        </div>

        {/* Resultado */}
        <div className="md:col-span-5 bg-slate-50 rounded-2xl p-5 border border-slate-200/90 space-y-4">
          <div className="space-y-0.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Cuota mensual equiv. estimada
            </span>
            <p className="text-2xl sm:text-3xl font-black text-[#5E1754] tabular-nums">
              {formatUsd(calculation.monthlyPaymentUsd)}
              <span className="text-xs font-semibold text-slate-500"> / mes</span>
            </p>
            <p className="text-[11px] text-slate-500">
              Monto financiado: <strong>{formatUsd(calculation.financedUsd)}</strong> ({100 - downPaymentPct}%)
            </p>
          </div>

          <div className="pt-3 border-t border-slate-200/80 space-y-1 text-xs text-slate-700">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">Gastos aprox. (8%–10%)</span>
              <span className="font-bold tabular-nums">
                {formatUsd(calculation.closingCostsLow)} – {formatUsd(calculation.closingCostsHigh)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-800">Ahorro inicial sugerido</span>
              <span className="font-black text-slate-900 tabular-nums">
                {formatUsd(calculation.totalCashLow)} – {formatUsd(calculation.totalCashHigh)}
              </span>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsappClick}
            className="w-full inline-flex items-center justify-center space-x-2 bg-[#E85D04] hover:bg-[#FF8500] active:scale-95 text-white font-black text-xs px-4 py-3 rounded-xl shadow-md transition-all"
          >
            <WhatsAppIcon className="w-4 h-4 flex-shrink-0" />
            <span>Consultar con crédito bancario</span>
            <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
          </a>
        </div>
      </div>

      {/* Precisión bancaria y cartel aclaratorio obligatorio */}
      <div className="bg-amber-50/80 border border-amber-200/90 rounded-2xl p-3.5 flex items-start space-x-2.5 text-[11px] sm:text-xs text-amber-950 leading-relaxed">
        <Info className="w-4 h-4 text-amber-700 mt-0.5 flex-shrink-0" />
        <p>
          <strong>Cálculo meramente orientativo.</strong> En Uruguay los créditos hipotecarios se pactan mayormente en Unidades Indexadas (UI) y esta simulación no incluye seguros de vida/incendio ni aranceles bancarios. Entidades habituales: BHU, Santander, Itaú, BBVA y Scotiabank (el BROU no otorga hipotecario directo sino convenio de bonificación en costos de solicitud con el BHU). <strong>Tasas vigentes, porcentaje financiable y aprobación final deben confirmarse directamente con tu banco.</strong>
        </p>
      </div>
    </section>
  );
};
