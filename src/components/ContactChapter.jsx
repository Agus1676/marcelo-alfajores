import { useState } from 'react';
import { Send } from 'lucide-react';
import { FAMILY } from '../data/family';
import { CONTACT, whatsappLink } from '../data/contact';
import { Reveal } from './Reveal';
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from './SocialIcons';

const INITIAL = {
  name: '',
  phone: '',
  city: '',
  type: 'Compra personal',
  product: 'Surtido de toda la familia',
  qty: '',
  message: '',
};

const field =
  'w-full rounded-xl border border-cream/15 bg-ink px-4 py-3 text-base text-cream placeholder:text-stone/70 focus:border-gold focus:outline-none';
const label = 'mb-1.5 block text-sm font-medium text-cream/70';

export function ContactChapter() {
  const [form, setForm] = useState(INITIAL);
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      'Hola Marcelo! Quiero hacer una consulta / pedido.',
      `Nombre: ${form.name}`,
      `Teléfono: ${form.phone}`,
      `Localidad: ${form.city}`,
      `Tipo: ${form.type}`,
      `Producto: ${form.product}`,
      form.qty ? `Cantidad: ${form.qty}` : '',
      form.message ? `Mensaje: ${form.message}` : '',
    ].filter(Boolean);
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const socials = [
    { name: 'Instagram', href: CONTACT.socials.instagram, Icon: InstagramIcon },
    { name: 'TikTok', href: CONTACT.socials.tiktok, Icon: TikTokIcon },
    { name: 'Facebook', href: CONTACT.socials.facebook, Icon: FacebookIcon },
  ];

  return (
    <section id="contacto" className="bg-ink py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">Contacto</p>
          <h2 className="font-display text-4xl font-extrabold leading-[1.02] sm:text-5xl">
            Hacé tu pedido o consultanos.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-cream/70">
            Completá el formulario y se abre WhatsApp con tu mensaje listo para enviar. También
            podés escribirnos directo.
          </p>

          <a
            href={whatsappLink('Hola Marcelo! Quiero hacer un pedido.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#25d366] px-7 py-4 text-base font-semibold text-[#06150c] transition-colors hover:bg-[#3ae37b]"
          >
            <WhatsAppIcon className="h-5 w-5" /> {CONTACT.whatsappDisplay}
          </a>

          <div className="mt-8 flex items-center gap-3">
            <span className="text-sm text-cream/60">Seguinos</span>
            {socials.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream/85 transition-colors hover:border-gold hover:bg-gold hover:text-ink"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={100}>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-4 rounded-2xl bg-cocoa p-6 sm:grid-cols-2 sm:p-8"
          >
            <div>
              <label className={label} htmlFor="c-name">Nombre</label>
              <input id="c-name" required value={form.name} onChange={set('name')} placeholder="Tu nombre" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="c-phone">WhatsApp</label>
              <input id="c-phone" required type="tel" value={form.phone} onChange={set('phone')} placeholder="2262 00-0000" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="c-city">Localidad</label>
              <input id="c-city" required value={form.city} onChange={set('city')} placeholder="Ej. Tandil" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="c-type">Tipo de consulta</label>
              <select id="c-type" value={form.type} onChange={set('type')} className={field}>
                <option>Compra personal</option>
                <option>Regalo o evento</option>
                <option>Comercio (mayorista)</option>
                <option>Distribuidor</option>
                <option>Otra consulta</option>
              </select>
            </div>
            <div>
              <label className={label} htmlFor="c-product">Producto</label>
              <select id="c-product" value={form.product} onChange={set('product')} className={field}>
                <option>Surtido de toda la familia</option>
                {FAMILY.map((f) => (
                  <option key={f.id} value={`${f.name} (${f.pack})`}>
                    {f.name} · {f.pack}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={label} htmlFor="c-qty">Cantidad aproximada</label>
              <input id="c-qty" value={form.qty} onChange={set('qty')} placeholder="Ej. 2 cajas o 100 unidades" className={field} />
            </div>
            <div className="sm:col-span-2">
              <label className={label} htmlFor="c-msg">Mensaje (opcional)</label>
              <textarea id="c-msg" rows={3} value={form.message} onChange={set('message')} placeholder="Contanos qué necesitás" className={`${field} resize-none`} />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-4 text-base font-semibold text-ink transition-colors hover:bg-gold-light sm:col-span-2"
            >
              <Send className="h-4 w-4" /> Enviar por WhatsApp
            </button>
            {sent && (
              <p className="text-sm text-gold sm:col-span-2">
                Se abrió WhatsApp con tu consulta. Enviá el mensaje para completar el pedido.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
