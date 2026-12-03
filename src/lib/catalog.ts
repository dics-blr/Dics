import rawCategories from '../data/raw_categories.json';
import rawProducts from '../data/raw_products.json';

export interface Category {
  id: number;
  name: string;
  slug: string;
  parent: number;
  count: number;
  description: string;
  image: string | null;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  brand: string | null;
  categories: string[];
  summary: string;
  description: string;
  images: string[];
  sku: string | null;
}

interface CategoryOverride {
  parentSlug?: string;
  name?: string;
  description?: string;
  image?: string;
}

const CATEGORY_OVERRIDES: Record<string, CategoryOverride> = {
  'ac-drives': {
    image: '/assets/site/frenic-ace-clear.jpg',
    description:
      'Fuji Electric and OMRON low-voltage AC drives for pumps, fans, conveyors, lifts and industrial machines — selected, supplied and supported by DICS engineers.',
  },
  'variable-frequency-drives': {
    image: '/assets/site/frenic-mega-g2-clear.jpg',
    description:
      'Low-voltage Variable Frequency Drives (VFDs) from Fuji Electric and OMRON for energy-saving motor speed, torque and process control.',
  },
  'fuji-drives-inverters': {
    parentSlug: 'ac-drives',
    name: 'Fuji Drives',
    description:
      'Fuji Electric high-performance AC drives for precise, energy-efficient speed control of AC motors, from compact micro drives to dedicated lift inverters.',
    image: '/assets/site/frenic-mini-clear.jpg',
  },
  'omron-drives-inverters': {
    parentSlug: 'ac-drives',
    name: 'Omron Drives',
    description:
      'OMRON inverters provide energy-efficient operation of facilities and machines with fine speed control and EtherCAT / Modbus connectivity.',
    image: '/assets/site/omron-3g3rx2-clear.jpg',
  },
  'brushless-motors': { parentSlug: 'motion-controller' },
  'stepper-motors': { parentSlug: 'motion-controller' },
  'fuji-electric-servo-system': {
    parentSlug: 'motion-controller',
    image: '/assets/site/fuji-alpha5-servo.jpg',
  },
  'omron-servomotors-servo-drivers': {
    parentSlug: 'motion-controller',
    image: '/assets/site/omron-1s-servo.jpg',
  },
  servos: { image: '/assets/site/omron-1s-servo.jpg' },
  patlite: {
    name: 'Tower Lamps & Signalling',
    image: '/assets/site/patlite-lr6-direct-mount.jpg',
  },
  'signal-tower': { image: '/assets/site/patlite-lr6-direct-mount.jpg' },
  'busbar-auxiliaries': {
    image: 'https://dicsglobal.com/wp-content/uploads/2022/11/busbars.jpg',
  },
  'autonics-lidar': {
    image: 'https://dicsglobal.com/wp-content/uploads/2022/10/LSE.png',
  },
  'motion-controllers': {
    image: 'https://dicsglobal.com/wp-content/uploads/2024/01/CJ1W-NC-500.jpg',
  },
};

const DRIVE_CATEGORY_SLUGS = new Set([
  'ac-drives',
  'variable-frequency-drives',
  'fuji-drives-inverters',
  'omron-drives-inverters',
]);
const DRIVE_BRAND_SLUGS = ['fuji-drives-inverters', 'omron-drives-inverters'];
const SERVO_BRAND_SLUGS = ['fuji-electric-servo-system', 'omron-servomotors-servo-drivers'];

const ACRONYMS = new Set([
  'AC',
  'DC',
  'CKD',
  'HMI',
  'IPC',
  'PLC',
  'IDEC',
  'UPS',
  'LED',
  'RFID',
  'OCR',
  'SSR',
  'PID',
  'VFD',
  'IO',
  'USB',
  'LAN',
  'POE',
  'SCADA',
]);

const BRAND_TITLE_MAP: Record<string, string> = {
  AUTONICS: 'Autonics',
  CROUZET: 'Crouzet',
  CRYDOM: 'Crydom',
  FUJI: 'Fuji',
  PROFACE: 'Pro-face',
  OMRON: 'Omron',
  PATLITE: 'Patlite',
  IDEC: 'IDEC',
};

function formatCategoryName(name: string): string {
  const formatted = name.replace(/[A-Za-z][A-Za-z-]*/g, (word) => {
    if (word !== word.toUpperCase() || word.length < 2) return word;
    if (BRAND_TITLE_MAP[word]) return BRAND_TITLE_MAP[word];
    if (ACRONYMS.has(word)) return word;
    return word.toLowerCase();
  });
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

const PRODUCT_IMAGE_OVERRIDES: Record<string, string> = {
  'fuji-frenic-solar-pump-controller-mini': '/assets/site/product-7027.jpg',
  'fuji-frenic-lift-lm1s': '/assets/site/frenic-lift-clear.jpg',
  'fuji-frenic-ehvac-specialized-application-inverters-fanpump-inverter':
    '/assets/site/frenic-ehvac-clear.jpg',
  'fuji-franic-mega': '/assets/site/frenic-mega-clear.jpg',
  'fuji-franic-ace': '/assets/site/frenic-ace-clear.jpg',
  'fuji-frenic-mini': '/assets/site/frenic-mini-clear.jpg',
  'fuji-alpha5-smart': '/assets/site/product-7015.jpg',
  'fuji-alpha7': '/assets/site/product-7013.jpg',
  'omron-high-function-general-purpose-inverters-3g3rx-v1':
    '/assets/site/omron-3g3rx-v1-clear.jpg',
  'omron-high-function-general-purpose-inverters-3g3rx2':
    '/assets/site/omron-3g3rx2-clear.jpg',
  'omron-multi-function-compact-inverter-3g3mx2-v1':
    '/assets/site/omron-3g3mx2-v1-clear.jpg',
  'omron-g5-series-pulse-train-input-type-ac-servomotors-servo-drives-r88m-ker88d-kp':
    '/assets/site/product-6432.jpg',
  'omron-ac-servomotors-and-smartstep-2-series-servo-drives-with-pulse-string-inputs-r88m-gr7d-bp':
    '/assets/site/product-6428.jpg',
  'omron-g-series-ac-servomotors-servo-drives-with-general-purpose-pulse-string-or-analog-inputs-r88m-gr88d-gt':
    '/assets/site/product-6424.jpg',
  'omron-g-series-ac-servomotors-servo-drives-with-built-in-mechatrolink-ii-communications-r88m-gr88d-gn-ml2':
    '/assets/site/product-6421.jpg',
  'omron-g5-series-ac-servomotors-servo-drives-with-general-purpose-pulse-train-or-analog-inputs-r88m-kr88d-kt':
    '/assets/site/product-6417.jpg',
  'omron-g5-series-ac-servomotors-servo-drives-with-built-in-mechatrolink-ii-communications-r88m-kr88d-kn-ml2':
    '/assets/site/product-6413.jpg',
  'omron-g5-series-linear-motor-servo-drives-with-built-in-ethercat-communications-linear-motor-type-r88l-ecr88d-kn-ect-l':
    '/assets/site/product-6407.jpg',
  'omron-g5-series-ac-servomotor-servo-drives-with-built-in-ethercat-communications-r88m-kr88d-kn-ect':
    '/assets/site/product-6404.jpg',
  'omron-c-servo-system-1s-series-r88m-1-r88d-1sn-ect': '/assets/site/product-6402.jpg',
  'omron-c-servo-system-1s-series-with-safety-functionality-r88m-1a-r88d-1san-ect':
    '/assets/site/product-6400.jpg',
  lr10: '/assets/site/patlite-lr6-direct-mount.jpg',
  'lr6-usb': '/assets/site/patlite-lr6-direct-mount.jpg',
  'ne-usb': '/assets/site/patlite-lr6-direct-mount.jpg',
};

const EXTRA_FUJI_DRIVES = [
  {
    slug: 'fuji-fvr-new-micro',
    name: 'FVR-Micro (New)',
    summary: 'Compact Fuji Electric AC drive with PID process control and a built-in RS-485 port.',
    image: '/assets/site/fvr-micro-clear.jpg',
    features: [
      'Starting torque: 200% for 0.5 s, 150% for 60 s',
      'PID process control',
      'Non-linear V/f pattern',
      'Inputs/outputs: DI 5, DO 1, relay 1, AI 2, AO 1',
      'Built-in braking transistor',
      'Built-in RS-485 port',
    ],
  },
  {
    slug: 'fuji-frenic-mini',
    name: 'FRENIC-Mini (New)',
    summary: 'Compact Fuji Electric AC drive offering stable low-speed operation and PID control.',
    image: '/assets/site/frenic-mini-clear.jpg',
    features: [
      'Dynamic torque vector control for high starting torque',
      'Slip compensation for stable low-speed operation',
      'Built-in PID control and cooling-fan ON/OFF control',
      'Standard RS-485 communications',
      'Inputs/outputs: DI 5, DO 2, relay 1, AI 2, AO 1',
    ],
  },
  {
    slug: 'fuji-franic-ace',
    name: 'FRENIC-Ace',
    summary: 'Standard next-generation Fuji Electric AC drive with customisable logic and built-in STO.',
    image: '/assets/site/frenic-ace-clear.jpg',
    features: [
      'Sensorless dynamic torque vector control & PM motor control',
      'Customisable logic function (up to 200 steps)',
      'Functional safety: Safe Torque Off (STO) built in',
      'Inputs/outputs: DI 7, DO 2, relay 1, AI 2, AO 1',
    ],
  },
  {
    slug: 'fuji-franic-mega',
    name: 'FRENIC-MEGA',
    summary: 'High-performance Fuji Electric inverter for demanding industrial applications.',
    image: '/assets/site/frenic-mega-clear.jpg',
    features: [
      'Closed-loop and sensorless vector control',
      'High overload capacity and fast response',
      'Built-in braking unit up to 22 kW',
    ],
  },
  {
    slug: 'fuji-frenic-hvac-aqua',
    name: 'FRENIC-HVAC / AQUA',
    summary: 'Dedicated HVAC, fan and water/wastewater AC drive up to 710 kW with built-in PID.',
    image: '/assets/site/frenic-hvac-aqua-clear.jpg',
    features: [
      'EMC filter and DC reactor built-in',
      '4 PID control functions and 4-pump cascade control',
      'Real-time clock and fire mode',
      'Standard communications: Modbus RTU, BACnet, Metasys N2',
      'Inputs/outputs: DI 9, DO 4, relay 2, AI 3, AO 2',
    ],
  },
  {
    slug: 'fuji-frenic-ehvac-specialized-application-inverters-fanpump-inverter',
    name: 'FRENIC-eHVAC',
    summary: 'Fuji Electric AC drive for fan and pump applications with built-in multi-pump control.',
    image: '/assets/site/frenic-ehvac-clear.jpg',
    features: [
      'EMC filter',
      '2 PID control functions',
      'Built-in multi-pump control',
      '200-step logic function',
      'Standard communications: Modbus RTU, BACnet, Metasys N2',
      'Inputs/outputs: DI 7, DO 3, relay 2, AI 2, AO 2',
    ],
  },
  {
    slug: 'fuji-frenic-mega-g2',
    name: 'FRENIC-MEGA G2',
    summary: 'Next-generation Fuji Electric high-performance AC drive with positioning and orientation functions.',
    image: '/assets/site/frenic-mega-g2-clear.jpg',
    features: [
      'Positioning and orientation function',
      'PID auto-tuning',
      'Load inertia estimation',
      'Load limiter and adaptive control',
      'Built-in braking transistor up to 75 kW',
      'Customisable logic functions (260 steps)',
      'Two on-board RS-485 ports',
      'Inputs/outputs: DI 11, enable (STO) inputs 2, DO 4, relay 2, AI 3, AO 2, pulse output 1',
    ],
  },
  {
    slug: 'fuji-frenic-ace-galm3x',
    name: 'FRENIC-Ace GALM3X',
    summary: 'Fuji Electric AC drive for geared (induction) motors in open-loop and closed-loop applications.',
    image: '/assets/site/frenic-ace-galm3x-clear.jpg',
    features: [
      'For geared (induction) motors in open-loop and closed-loop applications',
      'Brake control function',
      'Output contactor function with BX signal',
      'Functional safety (STO) built in, so an MC contactor can be avoided',
      'Simple rescue operation with UPS',
      'Multi-step speed command with six independently settable S-curves during acceleration/deceleration',
      'Soft start with DC braking at start-up',
    ],
  },
  {
    slug: 'fuji-frenic-mini-lift',
    name: 'FRENIC-Mini Lift',
    summary: 'Dedicated Fuji Electric lift inverter for geared open-loop applications, 3.7 kW to 7.5 kW.',
    image: '/assets/site/frenic-mini-lift-clear.jpg',
    features: [
      'Dedicated lift inverter for geared open-loop applications',
      'Available in ratings from 3.7 kW to 7.5 kW',
      'Overload capacity: 200% for 0.5 s, 150% for 1 min',
      'Sensorless dynamic torque vector control',
      'Automatic rescue operation with UPS (single-phase 240 V)',
      'Rescue operation in the light-load direction during UPS operation',
      'Soft start with zero-speed DC braking',
      'Multi-speed command with six independently settable S-curves during acceleration/deceleration',
      'Built-in brake and output contactor function with BX signal',
      'Economical and user-friendly',
    ],
  },
  {
    slug: 'fuji-frenic-lift-lm1s',
    name: 'FRENIC-Lift (New)',
    summary: 'Fuji Electric lift inverter for induction and permanent-magnet motors, 4 kW to 22 kW, up to 4 m/s.',
    image: '/assets/site/frenic-lift-clear.jpg',
    features: [
      'Book-type shape with dual mounting, designed for machine-room-less applications',
      'Vector control with peripheral PG (PMSM)',
      'Common for IM (open/closed loop) and PM motors',
      'High performance at speeds up to 4 m/s',
      'Available from 4 kW to 22 kW',
      'Functional safety certified to EN 81-1/2 and EN 81-20 for easier installation',
      'Energy-saving modes according to ISO 25745',
      'Customisable logic capability',
      'Easy rescue operation with battery or single-phase 230 V AC UPS',
      'Safe Torque Off (STO) function with SIL 3',
      'Brake monitoring for unintended car movement',
    ],
  },
];

const typedRawCategories = rawCategories as Category[];
const typedRawProducts = rawProducts as Product[];

export const CATEGORIES: Category[] = typedRawCategories.map((cat) => {
  const ov = CATEGORY_OVERRIDES[cat.slug];
  if (!ov) {
    return { ...cat, name: formatCategoryName(cat.name) };
  }
  const parentId = ov.parentSlug
    ? typedRawCategories.find((c) => c.slug === ov.parentSlug)?.id ?? cat.parent
    : cat.parent;
  return {
    ...cat,
    parent: parentId,
    name: ov.name ?? formatCategoryName(cat.name),
    description: ov.description ?? cat.description,
    image: ov.image ?? cat.image,
  };
});

const updatedProducts: Product[] = typedRawProducts.map((p) => {
  const overrideImg = PRODUCT_IMAGE_OVERRIDES[p.slug];
  return overrideImg ? { ...p, images: [overrideImg, ...p.images.slice(1)] } : p;
});

const productMapRaw = new Map(updatedProducts.map((p) => [p.slug, p]));
const extraSlugs = new Set(EXTRA_FUJI_DRIVES.map((d) => d.slug));

const extraProducts: Product[] = EXTRA_FUJI_DRIVES.map((d, idx) => {
  const existing = productMapRaw.get(d.slug);
  const images = d.image ? [d.image] : existing?.images ?? [];
  return {
    id: existing?.id ?? 990000 + idx,
    slug: d.slug,
    name: d.name,
    brand: 'Fuji Electric',
    categories: ['fuji-drives-inverters'],
    summary: d.summary,
    description: d.features.map((f) => `• ${f}`).join('\n'),
    images,
    sku: existing?.sku ?? null,
  };
});

export const ALL_PRODUCTS: Product[] = [
  ...updatedProducts.filter((p) => !extraSlugs.has(p.slug)),
  ...extraProducts,
];

const catById = new Map(CATEGORIES.map((c) => [c.id, c]));
const catBySlug = new Map(CATEGORIES.map((c) => [c.slug, c]));
const productBySlug = new Map(ALL_PRODUCTS.map((p) => [p.slug, p]));

export const TOP_CATEGORIES: Category[] = CATEGORIES.filter((c) => c.parent === 0).sort((a, b) =>
  a.name.localeCompare(b.name)
);

export const ALL_BRAND_NAMES: string[] = Array.from(
  new Set(ALL_PRODUCTS.map((p) => p.brand).filter((b): b is string => Boolean(b)))
).sort();

export function getCategory(slug: string): Category | undefined {
  return catBySlug.get(slug);
}

export function getProduct(slug: string): Product | undefined {
  return productBySlug.get(slug);
}

export function getCategoryChildren(cat: Category): Category[] {
  const children = CATEGORIES.filter((c) => c.parent === cat.id);
  const filtered =
    cat.slug === 'ac-drives'
      ? children.filter((c) => DRIVE_BRAND_SLUGS.includes(c.slug))
      : cat.slug === 'motion-controller'
      ? children.filter((c) => c.slug !== 'servos')
      : children;

  if (cat.slug === 'variable-frequency-drives') {
    return CATEGORIES.filter((c) => DRIVE_BRAND_SLUGS.includes(c.slug));
  }
  if (cat.slug === 'servos') {
    return CATEGORIES.filter((c) => SERVO_BRAND_SLUGS.includes(c.slug));
  }
  return filtered.sort((a, b) => a.name.localeCompare(b.name));
}

export function getCategoryTrail(cat: Category): Category[] {
  const trail: Category[] = [];
  let cur: Category | undefined = cat;
  while (cur) {
    trail.unshift(cur);
    cur = cur.parent ? catById.get(cur.parent) : undefined;
  }
  return trail;
}

export function getCategoryPath(cat: Category): string {
  return getCategoryTrail(cat)
    .map((c) => c.slug)
    .join('/');
}

export function getCategoryDisplayName(cat: Category): string {
  const parent = cat.parent ? catById.get(cat.parent) : undefined;
  if (
    ['OMRON', 'AUTONICS', 'FUJI', 'CKD', 'CROUZET', 'CRYDOM', 'PROFACE', 'PRO-FACE'].includes(
      cat.name.toUpperCase()
    ) &&
    parent
  ) {
    return `${cat.name} ${parent.name}`;
  }
  return cat.name;
}

function getDescendantSlugs(cat: Category): Set<string> {
  const slugs = new Set<string>([cat.slug]);
  const stack = [cat.id];
  while (stack.length) {
    const id = stack.pop()!;
    for (const c of CATEGORIES) {
      if (c.parent === id) {
        slugs.add(c.slug);
        stack.push(c.id);
      }
    }
  }
  return slugs;
}

export function getCategoryProducts(cat: Category): Product[] {
  if (DRIVE_CATEGORY_SLUGS.has(cat.slug)) {
    const targetSlugs = DRIVE_BRAND_SLUGS.includes(cat.slug) ? [cat.slug] : DRIVE_BRAND_SLUGS;
    const fujiList = targetSlugs.includes('fuji-drives-inverters') ? extraProducts : [];
    const omronList = targetSlugs.includes('omron-drives-inverters')
      ? ALL_PRODUCTS.filter(
          (p) =>
            p.categories.includes('omron-drives-inverters') &&
            p.brand === 'OMRON' &&
            /\b3G3/.test(p.name)
        )
      : [];
    return [...fujiList, ...omronList];
  }
  if (cat.slug === 'servos') {
    return ALL_PRODUCTS.filter((p) => p.categories.some((c) => SERVO_BRAND_SLUGS.includes(c)));
  }
  const slugs = getDescendantSlugs(cat);
  return ALL_PRODUCTS.filter((p) => p.categories.some((c) => slugs.has(c)));
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const catSet = new Set(product.categories);
  return ALL_PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.categories.some((c) => catSet.has(c))
  ).slice(0, limit);
}

export function searchProducts(params: {
  q?: string;
  brand?: string;
  category?: string;
}): Product[] {
  const query = params.q?.trim().toLowerCase();
  let list = ALL_PRODUCTS;

  if (params.category) {
    const cat = getCategory(params.category);
    if (cat) list = getCategoryProducts(cat);
  }
  if (params.brand) {
    list = list.filter((p) => p.brand === params.brand);
  }
  if (query) {
    const terms = query.split(/\s+/);
    list = list.filter((p) => {
      const hay = `${p.name} ${p.brand ?? ''} ${p.slug.replace(/-/g, ' ')} ${p.categories
        .join(' ')
        .replace(/-/g, ' ')}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }
  return list;
}
