export type ImplementCategory =
  | 'Rotavators'
  | 'Cultivators'
  | 'Ploughs'
  | 'Seed Drills'
  | 'Harrows'
  | 'Harvesting Equipment'
  | 'Land Preparation & Haulage';

export interface ImplementProduct {
  id: string;
  name: string;
  category: ImplementCategory;
  compatibleHp: string;
  workingWidth: string;
  image: string;
  summary: string;
  highlights: string[];
  applications: string[];
}

export const IMPLEMENT_CATEGORIES: ImplementCategory[] = [
  'Rotavators',
  'Cultivators',
  'Ploughs',
  'Seed Drills',
  'Harrows',
  'Harvesting Equipment',
  'Land Preparation & Haulage',
];

export const IMPLEMENTS_CATALOG: ImplementProduct[] = [
  {
    id: 'mahindra-gyrovator-zlx',
    name: 'Mahindra Gyrovator ZLX+ Rotavator',
    category: 'Rotavators',
    compatibleHp: '35 – 55 HP',
    workingWidth: '5 ft / 6 ft / 7 ft',
    image: '/images/implements/rotavator.jpg',
    summary:
      'Heavy-duty rotary tiller designed for uniform seedbed preparation and wet paddy puddling with multi-speed rotor gearbox.',
    highlights: [
      'Boron steel L-type / C-type blades for longer wear life',
      'Multi-speed gear drive for dry & wet land conditions',
      'Water-tight duo-cone mechanical seal for deep puddling',
    ],
    applications: ['Paddy Puddling', 'Stubble Incorporation', 'Fine Seedbed Prep'],
  },
  {
    id: 'mahindra-rigid-spring-cultivator',
    name: 'Mahindra Heavy-Duty Spring Loaded Cultivator',
    category: 'Cultivators',
    compatibleHp: '30 – 55 HP',
    workingWidth: '9-Tyne / 11-Tyne',
    image: '/images/implements/cultivator.jpg',
    summary:
      'High-clearance spring-loaded cultivator engineered to loosen hard soil crusts, aerate roots, and resist stone/root shock.',
    highlights: [
      'Forged heavy-duty tynes with reversible shovels',
      'High-tension double coil springs prevent frame damage',
      'Uniform depth across uneven field contours',
    ],
    applications: ['Primary & Secondary Tillage', 'Inter-Row Loosening', 'Weed Control'],
  },
  {
    id: 'mahindra-hydraulic-reversible-mb-plough',
    name: 'Mahindra Hydraulic Reversible MB Plough',
    category: 'Ploughs',
    compatibleHp: '42 – 60 HP',
    workingWidth: '2-Bottom / 3-Bottom',
    image: '/images/implements/plough.jpg',
    summary:
      'Precision mould-board plough with hydraulic turnover cylinder for clean soil inversion without dead furrows.',
    highlights: [
      'Hardened high-carbon steel shares and mould boards',
      'Hydraulic turnover saves headland turning time',
      'Deep inversion buries crop residue and weeds effectively',
    ],
    applications: ['Deep Primary Ploughing', 'Hardpan Breaking', 'Soil Inversion'],
  },
  {
    id: 'mahindra-zero-till-seed-drill',
    name: 'Mahindra Seed-Cum-Fertilizer Drill',
    category: 'Seed Drills',
    compatibleHp: '35 – 50 HP',
    workingWidth: '9-Row / 11-Row',
    image: '/images/implements/seed-drill.jpg',
    summary:
      'Precision fluted-roller metering drill for accurate seed spacing and simultaneous basal fertilizer placement.',
    highlights: [
      'Independent fluted-roller calibration for wheat, pulses & paddy',
      'Zero-till / conventional furrow opener compatibility',
      'Uniform germination depth improves crop establishment',
    ],
    applications: ['Line Sowing', 'Basal Fertilizer Placement', 'Zero-Till Seeding'],
  },
  {
    id: 'mahindra-offset-disc-harrow',
    name: 'Mahindra Heavy-Duty Offset Disc Harrow',
    category: 'Harrows',
    compatibleHp: '40 – 60 HP',
    workingWidth: '14-Disc / 16-Disc',
    image: '/images/implements/disc-harrow.jpg',
    summary:
      'Notched front and plain rear high-carbon discs built to cut clods, chop stubborn stalks, and level ploughed fields.',
    highlights: [
      'Sealed heavy-duty taper roller bearings',
      'Adjustable gang angle for aggressive or light finishing passes',
      'Ideal for black cotton and hard alluvial soils',
    ],
    applications: ['Clod Crushing', 'Residue Chopping', 'Pre-Sowing Levelling'],
  },
  {
    id: 'mahindra-paddy-combine-harvester',
    name: 'Mahindra Multi-Crop / Straw Harvesting Solutions',
    category: 'Harvesting Equipment',
    compatibleHp: '45 – 60 HP (Tractor-Mounted / Allied)',
    workingWidth: '7 ft – 14 ft Cutter Bar / Straw Reaper',
    image: '/images/implements/harvester.jpg',
    summary:
      'Reliable crop-harvesting and post-harvest straw management equipment matched to high-torque Mahindra PTO tractors.',
    highlights: [
      'High-efficiency threshing drum minimizes grain breakage',
      'Smooth PTO power delivery with Arjun & Yuvo Tech+ models',
      'Backed by Sri Sankar Motors parts & seasonal service support',
    ],
    applications: ['Paddy & Wheat Harvesting', 'Straw Reaping', 'Fodder Recovery'],
  },
  {
    id: 'mahindra-hydraulic-tipping-trailer',
    name: 'Mahindra Hydraulic Tipping Trailer & Laser Leveller',
    category: 'Land Preparation & Haulage',
    compatibleHp: '33 – 57 HP',
    workingWidth: '5-Ton / 7-Ton Tipping & 7 ft Leveller',
    image: '/images/implements/trailer-leveller.jpg',
    summary:
      'Heavy-duty hydraulic tipping trailers for agricultural haulage alongside precision land-levelling buckets for water-saving irrigation.',
    highlights: [
      'Reinforced chassis channel with single/double-acting hydraulic ram',
      'Uniform field grading reduces irrigation water usage',
      'Engineered to pair seamlessly with Mahindra ADDC/EDDC hydraulics',
    ],
    applications: ['Harvest Produce Haulage', 'Precision Field Levelling', 'Construction Material'],
  },
];
