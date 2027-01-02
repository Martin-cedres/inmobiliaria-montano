'use client';

import React, { useMemo, useState } from 'react';
import { Calculator, Info, ExternalLink, ArrowRight, CheckCircle2 } from 'lucide-react';
import { MONTAÑO_WHATSAPP_PHONE } from '@/utils/whatsapp';
import { trackWhatsappClick } from '@/utils/telemetry';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';

export type IrpfRegime = 'ficto' | 'real' | 'exonerado';

interface SellerCostCalculatorProps {
  defaultPriceUsd?: number;
  defaultRegime?: IrpfRegime;
  title?: string;
  subtitle?: string;
  className?: string;
}

const DGI_URL = 'https://www.gub.uy/direccion-general-impositiva/';
const CATASTRO_URL =
  'https://www.gub.uy/ministerio-economia-finanzas/direccion-nacional-catastro';

const PRICE_PRESETS = [90000, 140000, 200000] as const;

function formatUsd(value: number): string {
  return `USD ${Math.round(value).toLocaleString('es-UY')}`;
}

function parsePositiveNumber(raw: string): number {
  const cleaned = raw.replace(/[^\d.]/g, '');
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

export const SellerCostCalculator: React.FC<SellerCostCalculatorProps> = ({
  defaultPriceUsd = 120000,
  defaultRegime = 'ficto',
  title = 'Calculadora de Gastos y Neto al Vender',
  subtitle = 'Estimá en segundos cuánto retenés de impuestos (ITP e IRPF) y cuál sería tu saldo neto aproximado antes de publicar.',
  className = '',
}) => {
  const [salePrice, setSalePrice] = useState<number>(defaultPriceUsd);
  const [cadastralValue, setCadastralValue] = useState<number>(
    Math.round(defaultPriceUsd * 0.55)
  );
  const [cadastralEdited, setCadastralEdited] = useState<boolean>(false);
  const [regime, setRegime] = useState<IrpfRegime>(defaultRegime);
  const [adjustedCost, setAdjustedCost] = useState<number>(
    Math.round(defaultPriceUsd * 0.75)
  );
  const [costEdited, setCostEdited] = useState<boolean>(false);
  const [includeCommission, setIncludeCommission] = useState<boolean>(true);

  const handleSalePriceChange = (nextPrice: number) => {
    setSalePrice(nextPrice);
    if (!cadastralEdited) {
      setCadastralValue(Math.round(nextPrice * 0.55));
    }
    if (!costEdited) {
      setAdjustedCost(Math.round(nextPrice * 0.75));
    }
  };

  const results = useMemo(() => {
    const safePrice = Math.max(0, salePrice);
    const safeCadastral = Math.max(0, cadastralValue);
    const safeAdjustedCost = Math.max(0, adjustedCost);

    // ITP vendedor: 2% sobre el valor real catastral
    const itpAmount = safeCadastral * 0.02;

    // Base fiscal para criterio ficto: mayor entre precio de venta y valor catastral
    const fiscalBase = Math.max(safePrice, safeCadastral);

    let irpfAmount = 0;
    let irpfDetail = '';

    if (regime === 'ficto') {
      // Criterio ficto: 12% sobre 15% del mayor entre precio y valor catastral = 1,8%
      irpfAmount = fiscalBase * 0.018;
      irpfDetail = '1,8% ficto (12% × 15%)';
    } else if (regime === 'real') {
      // Criterio real: 12% sobre la ganancia neta (precio - costo actualizado por UI - ITP)
      const taxableGain = Math.max(0, safePrice - safeAdjustedCost - itpAmount);
      irpfAmount = taxableGain * 0.12;
      irpfDetail =
        taxableGain > 0
          ? `12% s/ ganancia de ${formatUsd(taxableGain)}`
          : 'Sin ganancia neta estimada';
    } else {
      irpfAmount = 0;
      irpfDetail = 'Exonerado / sin ganancia (ver nota)';
    }

    // Arancel inmobiliario estándar de plaza: 3% + IVA (22%) = 3,66%
    const commissionBase = includeCommission ? safePrice * 0.03 : 0;
    const commissionIva = includeCommission ? commissionBase * 0.22 : 0;
    const commissionTotal = commissionBase + commissionIva;

    const totalCosts = itpAmount + irpfAmount + commissionTotal;
    const netAmount = Math.max(0, safePrice - totalCosts);

    return {
      itpAmount,
      irpfAmount,
      irpfDetail,
      commissionTotal,
      totalCosts,
      netAmount,
      costsPercentage: safePrice > 0 ? (totalCosts / safePrice) * 100 : 0,
    };
  }, [salePrice, cadastralValue, regime, adjustedCost, includeCommission]);

  const regimeLabel =
    regime === 'ficto'
      ? 'Compra anterior al 1/7/2007 (IRPF ficto 1,8%)'
      : regime === 'real'
        ? 'Compra desde 1/7/2007 (IRPF real 12%)'
        : 'Vivienda permanente / sin ganancia';

  const whatsappMessage = `Hola Daniel, usé la calculadora de gastos en la web de Inmobiliaria Montaño y quiero pedir una tasación real de mercado sin costo:\n- Precio estimado de venta: ${formatUsd(salePrice)}\n- Régimen IRPF: ${regimeLabel}\n- Valor catastral estimado: ${formatUsd(cadastralValue)}\n- Total gastos estimados: ${formatUsd(results.totalCosts)}\n- Neto aproximado: ${formatUsd(results.netAmount)}\n\n¿Podemos coordinar una evaluación real de mi propiedad?`;
  const whatsappUrl = `https://wa.me/${MONTAÑO_WHATSAPP_PHONE}?text=${encodeURIComponent(whatsappMessage)}`;

  const handleWhatsappClick = () => {
    trackWhatsappClick({
      buttonPosition: 'valuation',
      pagePath: typeof window !== 'undefined' ? window.location.pathname : '/guia-vender-propiedad-san-jose-gastos-irpf-itp',
    });
  };

  return (
    <div
      id="calculadora-gastos-venta"
      className={`bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-purple-200/80 shadow-md scroll-mt-24 ${className}`}
    >
      {/* Cabecera */}
      <div className="space-y-2 text-left mb-6 pb-5 border-b border-slate-100">
        <span className="inline-flex items-center space-x-1.5 bg-[#5E1754]/10 text-[#5E1754] border border-[#5E1754]/15 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
          <Calculator className="w-3.5 h-3.5 text-[#E85D04]" />
          <span>Simulador Interactivo • Uruguay</span>
        </span>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight">
          {title}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
        {/* Columna Controles */}
        <div className="lg:col-span-7 space-y-5">
          {/* Precio de venta */}
          <div className="space-y-2">
            <label
              htmlFor="seller-calc-price"
              className="block text-xs font-extrabold uppercase tracking-wide text-slate-700"
            >
              Precio estimado de venta (USD)
            </label>
            <input
              id="seller-calc-price"
              type="number"
              min={0}
              step={1000}
              value={salePrice}
              onChange={(e) => handleSalePriceChange(parsePositiveNumber(e.target.value))}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-base font-black text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5E1754] tabular-nums"
            />
            <div className="flex flex-wrap gap-2 pt-0.5">
              {PRICE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleSalePriceChange(preset)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    salePrice === preset
                      ? 'bg-[#5E1754] text-white border-[#5E1754]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-[#5E1754]/50'
                  }`}
                >
                  {formatUsd(preset)}
                </button>
              ))}
            </div>
          </div>

          {/* Valor catastral */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="seller-calc-cadastral"
                className="block text-xs font-extrabold uppercase tracking-wide text-slate-700"
              >
                Valor real catastral estimado (USD)
              </label>
              {cadastralEdited && (
                <button
                  type="button"
                  onClick={() => {
                    setCadastralEdited(false);
                    setCadastralValue(Math.round(salePrice * 0.55));
                  }}
                  className="text-[11px] font-bold text-[#5E1754] hover:underline cursor-pointer"
                >
                  Usar ref. 55%
                </button>
              )}
            </div>
            <input
              id="seller-calc-cadastral"
              type="number"
              min={0}
              step={500}
              value={cadastralValue}
              onChange={(e) => {
                setCadastralEdited(true);
                setCadastralValue(parsePositiveNumber(e.target.value));
              }}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5E1754] tabular-nums"
            />
            <p className="text-[11px] text-slate-500">
              Dato orientativo (se sugiere el 55% del precio). Revisá tu cédula catastral o recibo de Contribución Inmobiliaria.
            </p>
          </div>

          {/* Régimen IRPF */}
          <fieldset className="space-y-2.5">
            <legend className="text-xs font-extrabold uppercase tracking-wide text-slate-700 mb-1">
              ¿Cuándo se compró originalmente la propiedad?
            </legend>
            <div className="grid grid-cols-1 gap-2">
              <label
                className={`flex items-start space-x-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                  regime === 'ficto'
                    ? 'bg-purple-50/70 border-[#5E1754] ring-1 ring-[#5E1754]/30'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="irpf-regime"
                  value="ficto"
                  checked={regime === 'ficto'}
                  onChange={() => setRegime('ficto')}
                  className="mt-0.5 accent-[#5E1754]"
                />
                <div className="space-y-0.5">
                  <span className="block text-xs sm:text-sm font-extrabold text-slate-900">
                    Anterior al 1/7/2007 — Criterio ficto (1,8%)
                  </span>
                  <span className="block text-[11px] text-slate-600">
                    Aplica 12% sobre una ganancia ficta del 15% del mayor valor entre precio y catastro. En herencias se toma la fecha de compra del causante.
                  </span>
                </div>
              </label>

              <label
                className={`flex items-start space-x-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                  regime === 'real'
                    ? 'bg-purple-50/70 border-[#5E1754] ring-1 ring-[#5E1754]/30'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="irpf-regime"
                  value="real"
                  checked={regime === 'real'}
                  onChange={() => setRegime('real')}
                  className="mt-0.5 accent-[#5E1754]"
                />
                <div className="space-y-0.5">
                  <span className="block text-xs sm:text-sm font-extrabold text-slate-900">
                    Desde el 1/7/2007 — Criterio real (12% s/ ganancia)
                  </span>
                  <span className="block text-[11px] text-slate-600">
                    Calculado sobre precio de venta menos costo original actualizado por UI, ITP y mejoras declaradas con BPS.
                  </span>
                </div>
              </label>

              <label
                className={`flex items-start space-x-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                  regime === 'exonerado'
                    ? 'bg-purple-50/70 border-[#5E1754] ring-1 ring-[#5E1754]/30'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="irpf-regime"
                  value="exonerado"
                  checked={regime === 'exonerado'}
                  onChange={() => setRegime('exonerado')}
                  className="mt-0.5 accent-[#5E1754]"
                />
                <div className="space-y-0.5">
                  <span className="block text-xs sm:text-sm font-extrabold text-slate-900">
                    Exonerado / Sin ganancia (vivienda permanente o venta sin utilidad)
                  </span>
                  <span className="block text-[11px] text-slate-600">
                    En vivienda permanente el escribano igual retiene al escriturar y luego se pide devolución ante DGI (Form. 5700) si se cumplen los topes.
                  </span>
                </div>
              </label>
            </div>
          </fieldset>

          {/* Costo actualizado editable solo cuando elige criterio real */}
          {regime === 'real' && (
            <div className="space-y-1.5 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="seller-calc-cost"
                  className="block text-xs font-extrabold uppercase tracking-wide text-slate-700"
                >
                  Costo original actualizado estimado (USD)
                </label>
                {costEdited && (
                  <button
                    type="button"
                    onClick={() => {
                      setCostEdited(false);
                      setAdjustedCost(Math.round(salePrice * 0.75));
                    }}
                    className="text-[11px] font-bold text-[#5E1754] hover:underline cursor-pointer"
                  >
                    Usar ref. 75%
                  </button>
                )}
              </div>
              <input
                id="seller-calc-cost"
                type="number"
                min={0}
                step={1000}
                value={adjustedCost}
                onChange={(e) => {
                  setCostEdited(true);
                  setAdjustedCost(parsePositiveNumber(e.target.value));
                }}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5E1754] tabular-nums"
              />
              <p className="text-[11px] text-slate-500">
                Sumá precio de compra actualizado por UI y mejoras documentadas con factura y aportes de BPS al día.
              </p>
            </div>
          )}

          {/* Toggle Honorarios */}
          <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
            <div className="space-y-0.5">
              <span className="block text-xs sm:text-sm font-extrabold text-slate-900">
                Incluir honorarios inmobiliarios (3% + IVA = 3,66%)
              </span>
              <span className="block text-[11px] text-slate-500">
                Arancel habitual de plaza. Se abona únicamente al escriturar la venta.
              </span>
            </div>
            <input
              type="checkbox"
              checked={includeCommission}
              onChange={(e) => setIncludeCommission(e.target.checked)}
              className="w-5 h-5 accent-[#5E1754] cursor-pointer flex-shrink-0"
            />
          </label>
        </div>

        {/* Columna Resultados */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-gradient-to-br from-[#2D0B28] via-[#43123C] to-[#5E1754] text-white rounded-2xl p-6 shadow-lg space-y-5">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Neto aproximado para vos
              </span>
              <p className="text-3xl sm:text-4xl font-black tracking-tight tabular-nums">
                {formatUsd(results.netAmount)}
              </p>
              <p className="text-xs text-purple-200">
                Sobre un precio estimado de {formatUsd(salePrice)} ({results.costsPercentage.toFixed(1)}% en costos e impuestos).
              </p>
            </div>

            <div className="divide-y divide-white/15 border-t border-white/15 text-xs sm:text-sm">
              <div className="py-2.5 flex items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-white block">ITP vendedor (2%)</span>
                  <span className="text-[11px] text-purple-200">
                    Sobre valor catastral ({formatUsd(cadastralValue)})
                  </span>
                </div>
                <span className="font-extrabold text-amber-200 tabular-nums">
                  {formatUsd(results.itpAmount)}
                </span>
              </div>

              <div className="py-2.5 flex items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-white block">IRPF estimado</span>
                  <span className="text-[11px] text-purple-200">{results.irpfDetail}</span>
                </div>
                <span className="font-extrabold text-amber-200 tabular-nums">
                  {formatUsd(results.irpfAmount)}
                </span>
              </div>

              <div className="py-2.5 flex items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-white block">Honorarios inmobiliarios</span>
                  <span className="text-[11px] text-purple-200">
                    {includeCommission ? '3% + IVA (3,66% al escriturar)' : 'No incluidos en este cálculo'}
                  </span>
                </div>
                <span className="font-extrabold text-amber-200 tabular-nums">
                  {formatUsd(results.commissionTotal)}
                </span>
              </div>

              <div className="pt-3 flex items-center justify-between gap-2 font-black">
                <span className="text-white">Total descuentos estimados</span>
                <span className="text-amber-300 tabular-nums">
                  {formatUsd(results.totalCosts)}
                </span>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsappClick}
              className="w-full inline-flex items-center justify-center space-x-2 bg-[#E85D04] hover:bg-[#FF8500] active:scale-95 text-white font-black text-xs sm:text-sm px-5 py-3.5 rounded-xl shadow-lg transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 flex-shrink-0" />
              <span>Pedir Tasación Real Sin Costo</span>
              <ArrowRight className="w-4 h-4 flex-shrink-0" />
            </a>
          </div>

          {/* Nota breve sobre exoneración por vivienda permanente */}
          <div className="bg-purple-50/70 border border-purple-200/80 rounded-2xl p-4 space-y-1.5 text-xs text-slate-700">
            <p className="font-black text-[#5E1754] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
              <span>Exoneración por vivienda permanente (Art. 27 lit. L, T.O. 2023)</span>
            </p>
            <p className="leading-relaxed">
              Podés recuperar el IRPF si la venta no supera las <strong>1.200.000 UI</strong>, reinvertís al menos el <strong>50%</strong> en una nueva vivienda permanente dentro de los <strong>12 meses</strong> y la compra nueva no supera las <strong>1.800.000 UI</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Cartel aclaratorio obligatorio */}
      <div className="mt-6 bg-amber-50/80 border border-amber-200/90 rounded-2xl p-4 flex items-start space-x-3 text-left text-xs text-amber-950">
        <Info className="w-4 h-4 text-amber-700 mt-0.5 flex-shrink-0" />
        <div className="space-y-1.5 leading-relaxed">
          <p>
            <strong>Aviso importante:</strong> Estimación orientativa basada en alícuotas vigentes de DGI/Catastro y arancel habitual de plaza. El cálculo exacto de ITP, IRPF, eventual exoneración por vivienda permanente, timbres y retenciones debe confirmarlo tu escribano con los títulos y la cédula catastral.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-bold text-[#5E1754]">
            <a
              href={DGI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              <span>Sitio oficial DGI</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={CATASTRO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              <span>Dirección Nacional de Catastro</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
