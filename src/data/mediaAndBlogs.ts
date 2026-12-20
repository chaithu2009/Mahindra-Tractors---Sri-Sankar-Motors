export interface MediaItem {
  id: string;
  title: string;
  category: 'Tractor Demonstration' | 'Product Introduction' | 'Agricultural Application' | 'Farming Story';
  duration: string;
  thumbnail: string;
  youtubeEmbedUrl: string;
  youtubeWatchUrl: string;
  summary: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: 'Tractor Guide' | 'Maintenance' | 'Farming Technology' | 'Implements';
  readTime: string;
  dateLabel: string;
  image: string;
  excerpt: string;
  content: string[];
}

export interface FaqItem {
  id: string;
  category: 'Tractor Selection' | 'Prices & Finance' | 'Specifications' | 'Implements' | 'Dealership Assistance';
  question: string;
  answer: string;
}

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'media-oja-launch',
    title: 'Mahindra OJA Next-Gen 4WD Engineering Introduction',
    category: 'Product Introduction',
    duration: '02:45',
    thumbnail: '/images/tractors/oja-3140.jpg',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/aqz-KE-bpKQ',
    youtubeWatchUrl: 'https://www.youtube.com/@MahindraTractorsOfficial/videos',
    summary:
      'Explore how Mahindra OJA combines 12F+12R Synchro Shuttle, e-PTO, and EDDC electronic hydraulics for precision orchard and wetland farming.',
  },
  {
    id: 'media-yuvo-puddling',
    title: 'Yuvo Tech+ 575 DI 4WD — Deep Paddy Puddling Demo',
    category: 'Agricultural Application',
    duration: '03:20',
    thumbnail: '/images/tractors/yuvo-tech-575.jpg',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4',
    youtubeWatchUrl: 'https://www.youtube.com/@MahindraTractorsOfficial/videos',
    summary:
      'See 4WD front-axle traction and 2,000 kg high-lift hydraulics working effortlessly with a 6-foot rotary tiller in flooded paddy fields.',
  },
  {
    id: 'media-xp-plus-haulage',
    title: 'Mahindra 575 DI XP Plus — ELS Torque & Fuel Efficiency',
    category: 'Tractor Demonstration',
    duration: '02:18',
    thumbnail: '/images/tractors/xp-plus-575.jpg',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/aqz-KE-bpKQ',
    youtubeWatchUrl: 'https://www.youtube.com/@MahindraTractorsOfficial/videos',
    summary:
      '4-cylinder Extra Long Stroke engine delivering 207 Nm backup torque for heavy cultivators, threshers, and rural haulage.',
  },
  {
    id: 'media-arjun-novo',
    title: 'Arjun Novo 605 DI-i — Heavy Commercial Applications',
    category: 'Farming Story',
    duration: '03:50',
    thumbnail: '/images/tractors/arjun-novo-605.jpg',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4',
    youtubeWatchUrl: 'https://www.youtube.com/@MahindraTractorsOfficial/videos',
    summary:
      '57 HP Synchromesh performance with 2,200 kg hydraulic lift built for multi-crop harvesters, laser land levellers, and balers.',
  },
  {
    id: 'media-implements-lineup',
    title: 'Showroom Yard — Mahindra Rotavator & Implement Matching',
    category: 'Agricultural Application',
    duration: '01:55',
    thumbnail: '/images/showroom/showroom-exterior-implements.jpg',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/aqz-KE-bpKQ',
    youtubeWatchUrl: 'https://www.youtube.com/@MahindraTractorsOfficial/videos',
    summary:
      'Inside Sri Sankar Motors in Maneswar: selecting the right Gyrovator, cultivator, or MB plough width for your tractor HP.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'guide-2wd-vs-4wd',
    title: '2WD vs 4WD Mahindra Tractors: Choosing the Right Drivetrain for Odisha Soils',
    category: 'Tractor Guide',
    readTime: '4 min read',
    dateLabel: 'Seasonal Advisory',
    image: '/images/tractors/yuvo-tech-575.jpg',
    excerpt:
      'Understand when a fuel-efficient 2WD XP Plus excels for haulage and dry tillage, and when sealed 4WD front-axle traction saves hours in paddy puddling.',
    content: [
      'Selecting between 2WD and 4WD starts with your primary crop cycle and soil moisture. For dryland cultivation, seed drilling, and rural trolley haulage, 2WD tractors like the Mahindra 475 DI XP Plus or 575 DI XP Plus provide nimble turning radius, lower tyre replacement cost, and strong road fuel economy.',
      'In wet paddy fields around Sambalpur and Maneswar where standing water and soft clay cause rear-wheel slip, 4WD distributes engine torque to all four wheels. This cuts wheel slippage, keeps rotavator passes uniform, and reduces diesel wasted per acre.',
      'At Sri Sankar Motors, M. Veera Muneshwara Rao and K. Shrihari help farmers evaluate soil type, annual tractor hours, and implement weight before recommending either configuration.',
    ],
  },
  {
    id: 'maintenance-500-hour-checklist',
    title: 'Essential Pre-Monsoon & 250-Hour Mahindra Tractor Maintenance Checklist',
    category: 'Maintenance',
    readTime: '5 min read',
    dateLabel: 'Service & Care',
    image: '/images/tractors/xp-plus-575.jpg',
    excerpt:
      'Simple checks on oil-immersed brakes, hydraulic strainers, dual-element air cleaners, and coolant levels keep your tractor ready through peak sowing.',
    content: [
      'Regular preventive care protects your 6-year Mahindra warranty and avoids mid-season downtime. Always inspect the dry/oil-bath air cleaner element daily during dusty summer tillage so the engine breathes clean air.',
      'Before entering flooded paddy fields, check front-axle oil seals on 4WD models, verify grease points on the steering knuckles and 3-point linkage, and inspect hydraulic oil levels so ADDC depth control stays responsive.',
      'Use only genuine Mahindra engine and transmission-hydraulic oils at scheduled 250-hour / 500-hour service intervals.',
    ],
  },
  {
    id: 'tech-mzip-els-hydraulics',
    title: 'How ELS Engines & High-Precision Hydraulics Boost Field Output',
    category: 'Farming Technology',
    readTime: '4 min read',
    dateLabel: 'Engineering Insight',
    image: '/images/tractors/arjun-novo-605.jpg',
    excerpt:
      'A plain-language look at Extra Long Stroke combustion torque, 12F+3R side-shift gearboxes, and Automatic Draft & Depth Control (ADDC).',
    content: [
      'Extra Long Stroke (ELS) engines generate strong backup torque at lower engine RPM, meaning the tractor pulls cleanly through sudden patches of hard clay without frequent downshifting.',
      'Modern Mahindra Yuvo Tech+ models add a 12 Forward + 3 Reverse full constant-mesh side-shift gearbox so operators can match exact ground speed to rotavators, seed drills, or sprayers.',
      'Combined with ADDC (or electronic EDDC on OJA), the 3-point linkage senses implement resistance automatically and maintains consistent furrow depth across the field.',
    ],
  },
  {
    id: 'implements-hp-matching',
    title: 'Matching Rotavators, Cultivators & Ploughs to Your Tractor Horsepower',
    category: 'Implements',
    readTime: '3 min read',
    dateLabel: 'Implement Guide',
    image: '/images/implements/rotavator.jpg',
    excerpt:
      'Avoid overloading your PTO or under-utilizing your tractor by pairing the right blade count and working width to your HP class.',
    content: [
      'An oversized implement strains the clutch, raises diesel consumption, and lowers PTO RPM; an undersized implement wastes field time. As a rule of thumb, 33–39 HP tractors pair well with 5-foot rotavators and 9-tyne cultivators.',
      'In the 44–50 HP bracket (XP Plus / SP Plus / Yuvo Tech+ 575–585), 6-foot heavy-duty rotavators, 11-tyne cultivators, and 2-bottom hydraulic reversible MB ploughs deliver optimal productivity.',
      'For 55–57 HP tractors like the Arjun Novo 605 DI-i, 7-foot rotavators, 3-bottom ploughs, laser levellers, and straw reapers unlock commercial-scale speed.',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Tractor Selection',
    question: 'Which Mahindra tractor series is best for paddy farming and puddling in Odisha?',
    answer:
      'For small plots and narrow orchards, the JIVO 245/365 4WD and OJA series excel. For medium-to-large paddy puddling, the Mahindra Yuvo Tech+ 575 DI (47 HP) and 585 DI (49 HP) in 4WD—along with the 475/575 DI XP Plus—are highly preferred for their sealed axles, 12F+3R speeds, and 1,500–2,000 kg hydraulic lift.',
  },
  {
    id: 'faq-2',
    category: 'Prices & Finance',
    question: 'Why are exact ex-showroom prices not listed directly online?',
    answer:
      'Tractor on-road pricing varies by variant (2WD vs 4WD, power steering, tyre size, dual clutch), state subsidies, and current dealership offers. Use our "Get the Latest Price / Request a Quotation" page or call +91 99384 53555 for an official Sri Sankar Motors quotation.',
  },
  {
    id: 'faq-3',
    category: 'Specifications',
    question: 'What warranty does Mahindra offer on XP Plus, Yuvo Tech+, and Arjun Novo tractors?',
    answer:
      'Eligible Mahindra XP Plus, Yuvo Tech+, OJA, and Arjun Novo models carry Mahindra’s 6-year standard warranty (terms vary by model and component; our showroom team explains the full warranty schedule during consultation).',
  },
  {
    id: 'faq-4',
    category: 'Implements',
    question: 'Can I purchase rotavators, cultivators, and ploughs together with my tractor?',
    answer:
      'Yes. Sri Sankar Motors stocks and supplies matching Mahindra agricultural implements—including Gyrovator rotavators, cultivators, MB ploughs, seed drills, disc harrows, and trailers—so your tractor and implement arrive properly matched.',
  },
  {
    id: 'faq-5',
    category: 'Dealership Assistance',
    question: 'Where is the Sri Sankar Motors showroom located and how can I visit?',
    answer:
      'Our showroom is located Near Punjab National Bank, MANESWAR, Halipali, Odisha – 768005. You can visit Monday to Saturday (9:30 AM – 7:00 PM), call +91 99384 53555, or open Google Maps directions directly from our Contact page.',
  },
];
