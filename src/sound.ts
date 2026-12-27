export const voidPath = '/void-sound-system-rental/';
export const deliveryOrigin = 'Downtown San Francisco';

export const voidFleet = [
  {
    name: 'Void Air Motion v2',
    quantity: 4,
    description: 'Sculpted three-way horn loudspeakers for the main sound system.'
  },
  {
    name: 'Void Arcline 218',
    quantity: 6,
    description: 'Dual 18-inch subwoofers for the low end on dance floors and live stages.'
  }
];

export const soundEquipment = [
  ...voidFleet,
  {
    name: 'QSC K12.2',
    quantity: 2,
    description: '12-inch powered loudspeakers for smaller rooms or DJ monitors.'
  },
  {
    name: 'Cerwin-Vega CVA-118',
    quantity: 1,
    description: '18-inch active subwoofer for small events or DJ monitoring.'
  }
];

export const partnerNote = 'These counts cover our own equipment only. Need extra speakers, monitors or specific DJ gear? We check partner availability for your date and quote those items separately.';

export const soundPackages = [
  {
    tier: 'Small',
    name: 'QSC PA',
    audience: 'Under 100 guests',
    bestFor: 'Intimate weddings, small parties, spoken word',
    price: 1000,
    deliveryMiles: 25,
    system: '2x QSC K12.2 mains + 1x Cerwin-Vega CVA-118 sub',
    includes: ['Setup and teardown', 'Basic cabling package', 'Sound check with operator on-site']
  },
  {
    tier: 'Medium',
    name: 'Void Dance Floor',
    audience: '100-500 guests',
    bestFor: 'Weddings, corporate events, DJ sets',
    price: 3000,
    deliveryMiles: 50,
    system: '2x Void Air Motion mains + 2x Void Arcline 218 subs',
    includes: ['Setup and teardown', 'Full cabling and signal package', 'Sound check with operator on-site', 'Backup system on standby']
  },
  {
    tier: 'Large',
    name: 'Full Void System',
    audience: '500+ guests',
    bestFor: 'Festivals, large corporate events, live music',
    price: null,
    deliveryMiles: null,
    system: '4x Void Air Motion mains + 6x Void Arcline 218 subs',
    includes: ['Full setup, sound check and operation', 'Dedicated system tech throughout the event', 'Complete backup PA system on-site', 'Coordination with venue and other vendors']
  }
] as const;

export type SoundPackage = typeof soundPackages[number];
export type Inquiry = SoundPackage['tier'] | 'Sound rental' | 'Lighting rental' | 'Other project';
export const voidPackages = soundPackages.filter(pkg => pkg.tier !== 'Small');

export function startingPrice(pkg: SoundPackage) {
  return pkg.price === null ? 'Custom quote' : `From $${pkg.price.toLocaleString('en-US')}`;
}

export function deliveryTerms(pkg: SoundPackage) {
  return pkg.deliveryMiles === null
    ? 'Delivery and logistics quoted for your venue'
    : `Delivery within ${pkg.deliveryMiles} miles of ${deliveryOrigin}`;
}

export function rentalQuestions(voidOnly: boolean) {
  const packages = voidOnly ? voidPackages : soundPackages;
  return [
    {
      question: voidOnly ? 'What does a Void rental cost?' : 'How much does it cost to rent a PA system?',
      answer: packages.map(pkg => `${pkg.name}: ${startingPrice(pkg)}.`).join(' ')
    },
    {
      question: 'Which system fits my event?',
      answer: packages.map(pkg => `${pkg.audience}: ${pkg.system}.`).join(' ') + ' We confirm coverage based on your venue and floor plan.'
    },
    {
      question: 'Does the operator stay for the show?',
      answer: 'Yes. A sound tech handles setup and sound check, runs the system throughout your event and packs it down afterward.'
    },
    {
      question: 'Is delivery included?',
      answer: `We measure from ${deliveryOrigin}. ` + packages.filter(pkg => pkg.deliveryMiles !== null)
        .map(pkg => `${pkg.name} includes delivery within ${pkg.deliveryMiles} miles.`).join(' ') +
        ' For longer trips and the Full Void System, we quote delivery based on your venue.'
    }
  ];
}
