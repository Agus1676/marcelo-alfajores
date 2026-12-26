// Datos de contacto — reemplazá los valores marcados con TODO por los reales.
export const CONTACT = {
  whatsapp: '5492262519345',
  whatsappDisplay: '+54 9 2262 51-9345',
  // TODO: email real
  email: 'hola@marcelo-alfajores.com',
  city: 'Necochea, Buenos Aires, Argentina',
  socials: {
    // TODO: usuarios reales
    instagram: 'https://instagram.com/marcelo.necochea',
    tiktok: 'https://tiktok.com/@marcelo.necochea',
    facebook: 'https://facebook.com/marcelo.necochea',
  },
};

export function whatsappLink(text = '') {
  const base = `https://wa.me/${CONTACT.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
