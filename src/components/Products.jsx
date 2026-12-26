import { ArrowUpRight } from 'lucide-react';
import { FAMILY } from '../data/family';
import { whatsappLink } from '../data/contact';
import { Reveal } from './Reveal';

export function Products({ onNavigate }) {
  return (
    <section id="productos" className="bg-cream py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#a8742a]">
            Nuestros productos
          </p>
          <h2 className="font-display text-4xl font-extrabold leading-[1.02] sm:text-6xl">
            La familia Marcelo.
          </h2>
          <p className="mt-4 text-lg text-ink/65">
            Siete variedades, cada una con su pack. Elegí la tuya y pedila por WhatsApp.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {FAMILY.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 70}>
              <a
                href={whatsappLink(`Hola Marcelo! Quiero consultar por ${p.name} (${p.pack}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-2xl bg-ink"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={p.image}
                    alt={`${p.name} — ${p.pack}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 p-3 sm:gap-3 sm:p-5">
                  <div className="min-w-0">
                    <h3 className="font-display truncate text-sm font-bold text-cream sm:text-lg">
                      {p.name}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-cream/60 sm:gap-2 sm:text-sm">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full sm:h-2.5 sm:w-2.5"
                        style={{ backgroundColor: p.color }}
                      />
                      <span className="truncate">
                        {p.pack}
                        {p.weight ? ` · ${p.weight}` : ''}
                      </span>
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-5 sm:w-5" />
                </div>
              </a>
            </Reveal>
          ))}

          {/* 8th tile: wholesale CTA */}
          <Reveal delay={210}>
            <button
              type="button"
              onClick={() => onNavigate('#mayoristas')}
              className="flex h-full min-h-[210px] w-full flex-col justify-between rounded-2xl bg-gold p-4 text-left transition-colors hover:bg-gold-light sm:min-h-[260px] sm:p-6"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-ink/70 sm:text-sm">
                Para comercios
              </span>
              <span className="font-display text-xl font-extrabold leading-tight sm:text-2xl lg:text-3xl">
                ¿Querés vender Marcelo en tu ciudad?
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold sm:text-sm">
                Ver venta mayorista <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
