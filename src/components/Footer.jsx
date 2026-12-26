import { Mail } from 'lucide-react';
import { CONTACT, whatsappLink } from '../data/contact';
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from './SocialIcons';

const LINKS = [
  { label: 'Productos', target: '#productos' },
  { label: 'Clásicos', target: '#clasicos' },
  { label: 'Nosotros', target: '#nosotros' },
  { label: 'Mayoristas', target: '#mayoristas' },
  { label: 'Contacto', target: '#contacto' },
];

export function Footer({ onNavigate }) {
  const socials = [
    { name: 'Instagram', href: CONTACT.socials.instagram, Icon: InstagramIcon },
    { name: 'TikTok', href: CONTACT.socials.tiktok, Icon: TikTokIcon },
    { name: 'Facebook', href: CONTACT.socials.facebook, Icon: FacebookIcon },
  ];

  return (
    <footer className="border-t border-cream/10 bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <button
          type="button"
          onClick={() => onNavigate('#inicio')}
          className="wordmark w-fit text-2xl"
          aria-label="Volver arriba"
        >
          Marcelo
        </button>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/70">
          {LINKS.map((l) => (
            <button
              key={l.target}
              type="button"
              onClick={() => onNavigate(l.target)}
              className="transition-colors hover:text-gold"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-cream/70">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold">
            <WhatsAppIcon className="h-4 w-4" /> {CONTACT.whatsappDisplay}
          </a>
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-gold">
            <Mail className="h-4 w-4" /> {CONTACT.email}
          </a>
          <div className="flex items-center gap-2">
            {socials.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 transition-colors hover:border-gold hover:bg-gold hover:text-ink"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} Alfajores Marcelo · Necochea, Buenos Aires, Argentina</span>
          <span>Calidad · Sabor · Tradición</span>
          <a
            href="https://agustinpollan.vercel.app/#"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-gold"
          >
            Desarrollado por <span className="font-semibold text-cream/80">Agustin Pollan</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
