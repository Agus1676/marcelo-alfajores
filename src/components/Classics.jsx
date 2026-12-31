import { useEffect, useRef } from 'react';
import { Reveal } from './Reveal';

export function Classics() {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
  }, []);

  return (
    <section id="clasicos" className="w-full bg-black text-cream">
      {/* Encabezado limpio ARRIBA del video (cero superposición sobre los alfajores) */}
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-8 text-center sm:px-8 sm:pt-20 sm:pb-10">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold sm:text-sm">
            Los clásicos
          </p>
          <h2 className="font-display text-3xl font-extrabold leading-[1.05] text-cream sm:text-5xl lg:text-6xl">
            Negro o blanco, siempre con dulce de leche.
          </h2>
        </Reveal>
      </div>

      {/* Escena panorámica 16:9 limpia de borde a borde */}
      <div className="relative mx-auto w-full max-w-[1600px] overflow-hidden bg-black">
        <div className="aspect-[16/9] w-full overflow-hidden">
          <video
            ref={videoRef}
            src="/assets/clasicos-wide-loop.mp4"
            poster="/assets/clasicos-wide.webp"
            preload="metadata"
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover object-center"
            aria-label="Marcelo Negro y Marcelo Blanco sobre una sola superficie"
          />
        </div>
        {/* Fundidos sutiles en los bordes para integrarse al 100% con el fondo */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent" />
      </div>

      {/* Textos alineados exactamente debajo de cada alfajor */}
      <Reveal className="relative mx-auto max-w-[1600px] px-5 pt-6 pb-16 text-center sm:px-0 sm:pt-8 sm:pb-20">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-0">
          <div className="sm:flex sm:flex-col sm:items-center sm:pr-[16%] sm:pl-[2%]">
            <h3 className="font-display text-2xl font-extrabold text-cream sm:text-3xl">
              Marcelo Negro
            </h3>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-cream/75 sm:text-base">
              Tapas de cacao, dulce de leche y baño de chocolate semi-amargo.
            </p>
          </div>
          <div className="sm:flex sm:flex-col sm:items-center sm:pl-[16%] sm:pr-[2%]">
            <h3 className="font-display text-2xl font-extrabold text-cream sm:text-3xl">
              Marcelo Blanco
            </h3>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-cream/75 sm:text-base">
              Masa suave, dulce de leche y baño de chocolate blanco.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
