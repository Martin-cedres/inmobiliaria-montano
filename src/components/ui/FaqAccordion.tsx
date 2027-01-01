import React from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  title?: string;
  subtitle?: string;
}

/**
 * Acordeón semántico basado en HTML nativo <details>/<summary> para que el 100%
 * de las preguntas y respuestas estén presentes en el HTML SSR crudo
 * (legibles por Googlebot, OAI-SearchBot, PerplexityBot y ClaudeBot sin ejecutar JS).
 */
export function FaqAccordion({
  items,
  title = 'Preguntas Frecuentes sobre la Compra de Casas en San José',
  subtitle = 'Resolvemos las consultas más habituales sobre documentación, créditos y procesos de compra.',
}: FaqAccordionProps) {
  return (
    <div className="space-y-6">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="inline-flex items-center space-x-1.5 bg-[#5E1754]/10 text-[#5E1754] px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Información de Utilidad</span>
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          {title}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
          {subtitle}
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-2.5">
        {items.map((item, idx) => (
          <details
            key={item.question}
            open={idx === 0}
            className="group rounded-2xl border bg-white hover:bg-slate-50/70 border-slate-200/80 shadow-2xs open:bg-white open:border-[#5E1754]/30 open:shadow-sm open:ring-1 open:ring-[#5E1754]/10 transition-all duration-200 overflow-hidden"
          >
            <summary className="list-none [&::-webkit-details-marker]:hidden w-full p-4 sm:p-5 flex items-center justify-between text-left gap-4 cursor-pointer focus:outline-none">
              <span className="font-extrabold text-sm sm:text-base leading-snug text-slate-900 group-open:text-[#5E1754] transition-colors">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-slate-100 text-slate-500 group-hover:bg-slate-200 group-open:bg-[#5E1754] group-open:text-white group-open:rotate-180 transition-all duration-200"
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </summary>
            <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal border-t border-slate-100 pt-3">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
