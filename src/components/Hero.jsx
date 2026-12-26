import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { whatsappLink } from '../data/contact';

export function Hero({ onNavigate }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.pause();
  }, []);

  return (
    <section id="inicio" className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
      <video
        ref={videoRef}
        src="/assets/hero-alfajor.mp4"
        poster="/assets/hero-frame.webp"
        preload="metadata"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/10" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/50 to-transparent sm:h-1/3 sm:via-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-28 sm:px-8 sm:pb-24 sm:pt-32">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/40 px-3.5 py-1.5 text-xs font-medium text-gold sm:mb-5 sm:px-4 sm:text-sm">
          Alfajores artesanales de Necochea
        </p>
        <h1 className="font-display max-w-3xl text-[2.65rem] font-extrabold leading-[1.0] sm:text-7xl lg:text-[5.5rem]">
          El mismo sabor, en todos tus momentos.
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/75">
          Siete variedades de alfajores Marcelo para elegir, compartir y repetir.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => onNavigate('#productos')}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-base font-semibold text-ink transition-colors hover:bg-gold-light"
          >
            Conocé la familia <ArrowRight className="h-4 w-4" />
          </button>
          <a
            href={whatsappLink('Hola Marcelo! Quiero hacer un pedido.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-cream/30 px-7 py-4 text-base font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
          >
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
