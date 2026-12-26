import { Check } from 'lucide-react';
import { whatsappLink } from '../data/contact';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './SocialIcons';

const POINTS = [
  'Siete variedades para armar tu surtido',
  'Packs listos para exhibir y vender',
  'Envíos a todo el país',
];

export function Wholesale() {
  return (
    <section id="mayoristas" className="bg-gold py-20 text-ink sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink/70">
            Venta mayorista
          </p>
          <h2 className="font-display text-4xl font-extrabold leading-[1.02] sm:text-6xl">
            Vendé Marcelo en tu comercio.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/80">
            Si tenés un kiosco, almacén, café o distribuidora en otra ciudad, escribinos y te
            pasamos la lista mayorista.
          </p>

          <ul className="mt-7 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-base font-medium">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-gold">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <a
            href={whatsappLink('Hola Marcelo! Tengo un comercio y quiero la lista mayorista.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-4 text-base font-semibold text-cream transition-colors hover:bg-cocoa"
          >
            <WhatsAppIcon className="h-5 w-5 text-[#25d366]" /> Pedir lista mayorista
          </a>
        </Reveal>

        <Reveal delay={100}>
          <img
            src="/assets/familia-lineup.webp"
            alt="Los siete packs de alfajores Marcelo"
            loading="lazy"
            decoding="async"
            className="w-full rounded-2xl shadow-2xl"
          />
        </Reveal>
      </div>
    </section>
  );
}
