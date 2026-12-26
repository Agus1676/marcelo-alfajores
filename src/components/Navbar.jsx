import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { whatsappLink } from '../data/contact';

const LINKS = [
  { label: 'Productos', target: '#productos' },
  { label: 'Clásicos', target: '#clasicos' },
  { label: 'Nosotros', target: '#nosotros' },
  { label: 'Mayoristas', target: '#mayoristas' },
  { label: 'Contacto', target: '#contacto' },
];

export function Navbar({ onNavigate }) {
  const [open, setOpen] = useState(false);

  const go = (target) => {
    setOpen(false);
    onNavigate(target);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-cream/10 bg-ink/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
        <button
          type="button"
          onClick={() => go('#inicio')}
          aria-label="Alfajores Marcelo — Inicio"
          className="wordmark text-2xl sm:text-3xl"
        >
          Marcelo
        </button>

        <nav className="hidden items-center gap-8 text-sm font-medium text-cream/75 md:flex">
          {LINKS.map((l) => (
            <button
              key={l.target}
              type="button"
              onClick={() => go(l.target)}
              className="transition-colors hover:text-gold"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink('Hola Marcelo! Quiero hacer un pedido.')}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-gold-light sm:px-5 sm:py-2.5"
          >
            Pedir
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-cream/10 bg-ink md:hidden">
          <ul className="mx-auto max-w-7xl px-4 py-2">
            {LINKS.map((l) => (
              <li key={l.target}>
                <button
                  type="button"
                  onClick={() => go(l.target)}
                  className="w-full border-b border-cream/10 py-4 text-left text-lg font-medium text-cream last:border-b-0"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
