import { deliveryOrigin, deliveryTerms, rentalQuestions, soundEquipment, soundPackages, voidFleet, voidPackages, voidPath } from './src/sound';

export const siteUrl = 'https://lightcodelabs.studio';

const areaServed = [
  { '@type': 'City', name: 'San Francisco' },
  { '@type': 'Place', name: 'San Francisco Bay Area' }
];

export function rentalMetadata(voidOnly: boolean) {
  const packages = voidOnly ? voidPackages : soundPackages;
  const equipment = voidOnly ? voidFleet : soundEquipment;
  const url = siteUrl + (voidOnly ? voidPath : '/');
  const business = {
    '@type': 'LocalBusiness',
    '@id': `${siteUrl}/#business`,
    name: 'LightCode Labs',
    description: `Sound and lighting rentals for San Francisco Bay Area events. Delivery starts in ${deliveryOrigin}.`,
    url: `${siteUrl}/`,
    image: `${siteUrl}/IMG_9594.JPG`,
    priceRange: '$$',
    address: { '@type': 'PostalAddress', addressLocality: 'San Francisco', addressRegion: 'CA', addressCountry: 'US' },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59'
    },
    areaServed
  };
  const service = {
    '@type': 'Service',
    name: voidOnly ? 'Void Acoustics Sound System Rental' : 'San Francisco Sound System Rental',
    serviceType: 'Event Sound System Rental',
    description: `Sound system rentals with delivery from ${deliveryOrigin}, setup, sound check and an on-site operator.`,
    provider: { '@id': business['@id'] },
    areaServed,
    url,
    offers: packages.map(pkg => ({
      '@type': 'Offer',
      name: `${pkg.tier} Event Sound Package`,
      description: `${pkg.name} for ${pkg.audience}. ${pkg.system}. ${deliveryTerms(pkg)}. ${pkg.includes.join('. ')}.`,
      url: `${url}#packages`,
      ...(pkg.price !== null && { priceCurrency: 'USD', price: String(pkg.price) })
    }))
  };
  const inventory = {
    '@type': 'ItemList',
    name: 'In-house sound rental equipment',
    itemListElement: equipment.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${item.quantity}x ${item.name}`,
      description: item.description
    }))
  };
  const faq = {
    '@type': 'FAQPage',
    mainEntity: rentalQuestions(voidOnly).map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer }
    }))
  };
  return [business, service, inventory, faq].map(block => ({ '@context': 'https://schema.org', ...block }));
}
