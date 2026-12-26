import { MapPin, ShieldCheck, Truck } from 'lucide-react';
import { LOCALITIES } from '../data/products';
import { RevealText } from './RevealText';

export function ExpansionShipping({ selectedLocality, onSelectLocality }) {
  return (
    <section id="envios" className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16">
      <div className="rounded-3xl border border-[#d9a45b]/20 bg-[#120d0a]/90 p-6 sm:p-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <RevealText className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#d9a45b]">
              Expansión Nacional
            </RevealText>
            <RevealText delay={90} as="h2" className="font-serif-editorial text-4xl sm:text-5xl leading-[0.98] text-[#f5efe6]">
              De Necochea <span className="italic text-[#d9a45b]">a tu localidad</span>.
            </RevealText>
            <p className="text-sm leading-relaxed text-[#a39586]">
              Lo que empezó en la costa atlántica hoy llega a todo el país con despacho diario y
              empaque térmico para que el baño de chocolate llegue intacto.
            </p>

            <div className="space-y-3 pt-2 text-xs text-[#f5efe6]/80">
              <div className="flex items-center gap-3">
                <Truck className="h-4 w-4 text-[#d9a45b]" />
                <span>Despacho en 24 hs hábiles desde nuestro obrador en Necochea.</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-4 w-4 text-[#d9a45b]" />
                <span>Caja reforzada con aislación térmica en días de calor.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#a39586]">
              Seleccioná tu zona para calcular envío
            </span>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {LOCALITIES.map((loc) => {
                const active = selectedLocality.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => onSelectLocality(loc)}
                    data-magnetic
                    className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? 'border-[#d9a45b] bg-[#18120e]'
                        : 'border-[#d9a45b]/15 bg-[#080605]/70 hover:border-[#d9a45b]/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-medium text-sm text-[#f5efe6]">{loc.name}</span>
                      <MapPin
                        className={`h-4 w-4 shrink-0 ${
                          active ? 'text-[#d9a45b]' : 'text-[#a39586]/50'
                        }`}
                      />
                    </div>
                    <div className="mt-3 space-y-1">
                      <p className="text-xs text-[#a39586]">{loc.eta}</p>
                      <p className="text-xs font-semibold text-[#d9a45b]">{loc.shippingLabel}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
