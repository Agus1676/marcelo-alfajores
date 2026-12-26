import { Reveal } from './Reveal';

const FACTS = [
  { value: '7', label: 'variedades' },
  { value: '60 y 80 g', label: 'tamaños' },
  { value: 'Necochea', label: 'Buenos Aires' },
];

export function About() {
  return (
    <section id="nosotros" className="bg-cream py-20 text-ink sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="overflow-hidden rounded-2xl bg-ink">
            <img
              src="/assets/editorial-bite.webp"
              alt="Alfajor Marcelo partido al medio con el dulce de leche estirándose"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#a8742a]">
            Nosotros
          </p>
          <h2 className="font-display text-4xl font-extrabold leading-[1.02] sm:text-5xl">
            Nacido en Necochea. Pensado para todo el país.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink/70">
            Marcelo es el alfajor que se hizo conocido en Necochea de boca en boca. Hoy queremos
            que llegue a más ciudades, a más mesas y a más comercios.
          </p>

          <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-ink/15 pt-7">
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt className="font-display text-xl font-extrabold sm:text-3xl">{f.value}</dt>
                <dd className="mt-1 text-sm text-ink/60">{f.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
