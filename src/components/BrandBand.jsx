const WORDS = [
  'Calidad',
  'Sabor',
  'Tradición',
  'Hechos con los mejores ingredientes',
  'Ideales para compartir',
  'Variedad de sabores',
];

export function BrandBand() {
  const items = [...WORDS, ...WORDS];
  return (
    <div className="overflow-hidden bg-gold py-4 text-ink" aria-hidden="true">
      <div className="animate-marquee items-center">
        {items.map((w, i) => (
          <div key={i} className="flex items-center whitespace-nowrap">
            <span className="font-display px-8 text-xl font-bold sm:text-2xl">{w}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-ink" />
          </div>
        ))}
      </div>
    </div>
  );
}
