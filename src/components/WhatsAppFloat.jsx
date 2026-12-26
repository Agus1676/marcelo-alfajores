import { whatsappLink } from '../data/contact';
import { WhatsAppIcon } from './SocialIcons';

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink('Hola MARCELO! Quiero hacer un pedido.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir por WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-[#06150c] shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-transform hover:scale-105"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
