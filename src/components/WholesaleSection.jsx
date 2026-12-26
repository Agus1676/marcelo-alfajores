import { useState } from 'react';
import { Building2, CheckCircle2, PackageCheck, Send } from 'lucide-react';
import { RevealText } from './RevealText';

const WHOLESALE_TIERS = [
  {
    name: 'Pack Comercio',
    units: '36 unidades (3 exhibidores)',
    ideal: 'Cafés, dietéticas, kioscos boutique',
  },
  {
    name: 'Pack Local',
    units: '72 unidades (6 exhibidores)',
    ideal: 'Panaderías, almacenes gourmet, paradores',
  },
  {
    name: 'Distribuidor Regional',
    units: '+144 unidades',
    ideal: 'Distribuidoras y cadenas de otras localidades',
  },
];

export function WholesaleSection() {
  const [form, setForm] = useState({
    business: '',
    city: '',
    contact: '',
    volume: 'Pack Comercio (36 u.)',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.business.trim() || !form.city.trim() || !form.contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="mayorista" className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Pitch */}
        <div className="lg:col-span-6 space-y-6">
          <RevealText className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#d9a45b]">
            Puntos de Venta & Mayorista
          </RevealText>
          <RevealText delay={90} as="h2" className="font-serif-editorial text-4xl sm:text-6xl leading-[0.95] text-[#f5efe6]">
            Llevá <span className="italic text-[#d9a45b]">MARCELO</span> a tu ciudad.
          </RevealText>
          <p className="text-sm sm:text-base leading-relaxed text-[#a39586]">
            Un producto viral con altísima rotación y exhibidor propio listo para mostrador.
            Buscamos comercios y distribuidores en nuevas localidades con precios directos de
            fábrica desde Necochea.
          </p>

          <div className="space-y-3 pt-2">
            {WHOLESALE_TIERS.map((tier) => (
              <div
                key={tier.name}
                className="flex items-start justify-between gap-4 rounded-2xl border border-[#d9a45b]/15 bg-[#120d0a]/80 p-4"
              >
                <div>
                  <h3 className="font-serif-editorial text-xl text-[#f5efe6]">{tier.name}</h3>
                  <p className="text-xs text-[#a39586]">{tier.ideal}</p>
                </div>
                <span className="shrink-0 rounded-full border border-[#d9a45b]/30 bg-[#d9a45b]/10 px-3 py-1 text-[11px] font-semibold text-[#d9a45b]">
                  {tier.units}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-6 pt-2 text-xs text-[#a39586]">
            <span className="inline-flex items-center gap-2">
              <PackageCheck className="h-4 w-4 text-[#d9a45b]" /> Incluye caja exhibidora
            </span>
            <span className="inline-flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#d9a45b]" /> Márgenes comerciales competitivos
            </span>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-[#d9a45b]/25 bg-[#120d0a]/95 p-6 sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-12 w-12 text-[#d9a45b]" />
                <h3 className="mt-4 font-serif-editorial text-3xl text-[#f5efe6]">
                  ¡Solicitud recibida!
                </h3>
                <p className="mt-2 max-w-sm text-sm text-[#a39586]">
                  Registramos tu comercio <strong className="text-[#f5efe6]">{form.business}</strong>{' '}
                  en <strong className="text-[#f5efe6]">{form.city}</strong>. Te enviaremos la lista
                  mayorista actualizada a la brevedad.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ business: '', city: '', contact: '', volume: 'Pack Comercio (36 u.)' });
                  }}
                  className="mt-6 rounded-full border border-[#d9a45b]/40 px-6 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#d9a45b] hover:bg-[#d9a45b] hover:text-[#080605]"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#d9a45b]">
                    Lista de Precios B2B
                  </span>
                  <h3 className="mt-1 font-serif-editorial text-3xl text-[#f5efe6]">
                    Solicitar lista mayorista
                  </h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-[11px] tracking-[0.16em] uppercase text-[#a39586]">
                      Nombre del Comercio / Distribuidora
                    </label>
                    <input
                      type="text"
                      required
                      value={form.business}
                      onChange={(e) => setForm({ ...form, business: e.target.value })}
                      placeholder="Ej. Café del Puerto"
                      className="w-full rounded-xl border border-[#d9a45b]/20 bg-[#080605] px-4 py-3 text-sm text-[#f5efe6] placeholder:text-[#a39586]/40 focus:border-[#d9a45b] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[11px] tracking-[0.16em] uppercase text-[#a39586]">
                        Ciudad / Localidad
                      </label>
                      <input
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        placeholder="Ej. Tandil, Buenos Aires"
                        className="w-full rounded-xl border border-[#d9a45b]/20 bg-[#080605] px-4 py-3 text-sm text-[#f5efe6] placeholder:text-[#a39586]/40 focus:border-[#d9a45b] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] tracking-[0.16em] uppercase text-[#a39586]">
                        WhatsApp o Email
                      </label>
                      <input
                        type="text"
                        required
                        value={form.contact}
                        onChange={(e) => setForm({ ...form, contact: e.target.value })}
                        placeholder="+54 9 2262 ..."
                        className="w-full rounded-xl border border-[#d9a45b]/20 bg-[#080605] px-4 py-3 text-sm text-[#f5efe6] placeholder:text-[#a39586]/40 focus:border-[#d9a45b] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] tracking-[0.16em] uppercase text-[#a39586]">
                      Volumen Inicial Estimado
                    </label>
                    <select
                      value={form.volume}
                      onChange={(e) => setForm({ ...form, volume: e.target.value })}
                      className="w-full rounded-xl border border-[#d9a45b]/20 bg-[#080605] px-4 py-3 text-sm text-[#f5efe6] focus:border-[#d9a45b] focus:outline-none"
                    >
                      <option>Pack Comercio (36 u.)</option>
                      <option>Pack Local (72 u.)</option>
                      <option>Distribuidor Regional (+144 u.)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  data-magnetic
                  data-cursor-text="ENVIAR"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#d9a45b] px-6 py-4 text-xs font-bold tracking-[0.2em] uppercase text-[#080605] transition-colors hover:bg-[#ebbf80]"
                >
                  <Send className="h-3.5 w-3.5" /> Solicitar Lista Mayorista
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
