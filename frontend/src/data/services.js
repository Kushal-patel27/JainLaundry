export const SERVICES_DATA = [
  {
    id: 'wash-and-fold',
    number: '01',
    name: 'Wash & Fold',
    category: 'Everyday Care',
    tagline: 'Sorted by fabric, washed gently, returned neatly folded.',
    description:
      'Designed for daily wear, linens, and household essentials. Garments are separated by color and weight, cleansed with gentle cycles, and folded cleanly for immediate wardrobe placement.',
    careNotes: ['Color-separated loads', 'Gentle drum agitation', 'Crisp stack folding'],
    illustrationKey: 'foldedGarments',
    accent: 'sage',
  },
  {
    id: 'wash-and-iron',
    number: '02',
    name: 'Wash & Iron',
    category: 'Everyday Care',
    tagline: 'Complete wash cycle paired with crisp press finishing.',
    description:
      'Ideal for workwear, shirts, trousers, and daily kurtas. Every piece moves from controlled washing directly to measured steam pressing so collars, cuffs, and seams sit effortlessly.',
    careNotes: ['Measured water temperature', 'Collar & cuff detailing', 'Hanger or folded finish'],
    illustrationKey: 'floatingShirt',
    accent: 'cyan',
  },
  {
    id: 'steam-ironing',
    number: '03',
    name: 'Steam Ironing',
    category: 'Finishing',
    tagline: 'Targeted steam relaxation that respects delicate weaves.',
    description:
      'High-precision steam pressing removes creases without scorching fibers or flattening natural fabric texture—keeping formal wear and soft weaves structured and breathable.',
    careNotes: ['Zero direct scorch risk', 'Fiber-safe steam flow', 'Ready-to-wear presentation'],
    illustrationKey: 'steamIron',
    accent: 'sage',
  },
  {
    id: 'dry-cleaning',
    number: '04',
    name: 'Dry Cleaning',
    category: 'Specialty',
    tagline: 'Solvent-based care for structured tailoring and fine textiles.',
    description:
      'Reserved for suits, blazers, silk, wool, and structured garments that cannot meet standard water immersion. Preserves shape, lining, dye depth, and crisp drape.',
    careNotes: ['Shape-preserving process', 'Spot attention prior to clean', 'Protective garment cover'],
    illustrationKey: 'washingDrum',
    accent: 'navy',
  },
  {
    id: 'premium-garment-care',
    number: '05',
    name: 'Premium Garment Care',
    category: 'Specialty',
    tagline: 'Individualized attention for heirlooms, occasion wear, and delicates.',
    description:
      'Tailored handling for embellished outfits, fine knits, and delicate fabrics. Inspected piece by piece before and after care so trims, buttons, and embroidery remain intact.',
    careNotes: ['Piece-by-piece inspection', 'Low-tension drying', 'Thoughtful packaging'],
    illustrationKey: 'washingMachine',
    accent: 'cyan',
  },
  {
    id: 'pickup-and-delivery',
    number: '06',
    name: 'Pickup & Delivery',
    category: 'Convenience',
    tagline: 'Doorstep collection and return built around your routine.',
    description:
      'Dedicated collection bags, transparent handoff at your doorstep, and careful return once your garments are finished—bringing thoughtful laundry care to your schedule.',
    careNotes: ['Reusable collection bags', 'Scheduled doorstep handoff', 'Direct WhatsApp coordination'],
    illustrationKey: 'deliveryProcess',
    accent: 'navy',
  },
];

export const SERVICE_CATEGORIES = ['All', 'Everyday Care', 'Finishing', 'Specialty', 'Convenience'];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Schedule your pickup',
    summary:
      'Choose your locality, select the care service your garments need, and share a preferred pickup window.',
    illustrationKey: 'calendarBag',
  },
  {
    step: '02',
    title: 'We collect your garments',
    summary:
      'Your items are gathered in dedicated JainLaundry collection bags with care notes recorded at pickup.',
    illustrationKey: 'laundryBag',
  },
  {
    step: '03',
    title: 'Professional garment care',
    summary:
      'Each batch is sorted by fabric and color, washed or dry-cleaned thoughtfully, and steam-finished.',
    illustrationKey: 'washingDrum',
  },
  {
    step: '04',
    title: 'Fresh clothes delivered',
    summary:
      'Crisply folded or hung garments return to your doorstep—clean, breathable, and ready to wear.',
    illustrationKey: 'deliveryProcess',
  },
];

export const CARE_PILLARS = [
  {
    index: 'I',
    title: 'Fabric-First Sorting',
    detail:
      'Whites, darks, everyday cottons, and delicate weaves are never crowded into a single undifferentiated cycle.',
  },
  {
    index: 'II',
    title: 'Measured Water & Steam',
    detail:
      'From gentle drum agitation to calibrated steam pressing, every step protects fiber strength and fit.',
  },
  {
    index: 'III',
    title: 'Transparent Coordination',
    detail:
      'Clear service selection, direct WhatsApp scheduling, and honest pickup confirmations—no automated guesswork.',
  },
  {
    index: 'IV',
    title: 'Consistent Presentation',
    detail:
      'Collars, cuffs, creases, and folds are finished consistently so clothes leave our care ready for your wardrobe.',
  },
];

export const SUGGESTED_LOCALITIES = [
  'Navrangpura, Ahmedabad',
  'Satellite, Ahmedabad',
  'Prahlad Nagar, Ahmedabad',
  'Bodakdev, Ahmedabad',
  'Vastrapur, Ahmedabad',
  'CG Road, Ahmedabad',
  'SG Highway, Ahmedabad',
  'Paldi, Ahmedabad',
  'Thaltej, Ahmedabad',
  'Bopal, Ahmedabad',
  'Maninagar, Ahmedabad',
];

export const PICKUP_WINDOWS = [
  'Morning (9:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 8:00 PM)',
];
