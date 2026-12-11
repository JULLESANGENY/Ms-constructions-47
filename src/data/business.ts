export const BUSINESS = {
  name: 'MS Construction 47',
  shortName: 'MS Construction',
  siteUrl: 'https://msconstructions47.com',
  phoneDisplay: '06 19 52 97 92',
  phoneHref: 'tel:+33619529792',
  phoneSchema: '+33619529792',
  whatsappNumber: '33619529792',
  email: 'msconstructionbatiment@gmail.com',
  formspreeAction: 'https://formspree.io/f/xrbykgjd',
  thankYouUrl: 'https://msconstructions47.com/merci/',
  streetAddress: "12 Rue d'Escanteloup",
  city: 'Marmande',
  postalCode: '47200',
  region: 'Lot-et-Garonne',
  country: 'FR',
  experienceYears: 35,
  insurance: 'SMABTP',
} as const;

export function buildWhatsAppUrl(prefilledMessage: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(prefilledMessage)}`;
}
