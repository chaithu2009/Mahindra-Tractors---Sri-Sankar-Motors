export interface OwnerProfile {
  id: 'main-owner' | 'co-partner';
  fullName: string;
  nickname: string;
  roleTitle: string;
  initials: string;
  photoSlotPath: string;
  bio: string;
  isPrimary: boolean;
}

export const BUSINESS_INFO = {
  companyName: 'SRI SANKAR MOTORS',
  showroomBrand: 'MAHINDRA TRACTORS',
  tagline: 'ENGINEERED FOR POWER. BUILT FOR FARMERS.',
  trustHeading: 'BUILT ON EXPERIENCE. DRIVEN BY TRUST.',
  trustDescription:
    'With over 23 years of experience in the tractor industry, Sri Sankar Motors is committed to supporting farmers with dependable Mahindra tractor solutions, knowledgeable guidance and lasting customer relationships.',
  experienceYears: '23+',
  address: {
    landmark: 'Near Punjab National Bank',
    locality: 'MANESWAR, Halipali',
    statePostalCountry: 'Odisha – 768005',
    fullSingleLine: 'Near Punjab National Bank, MANESWAR, Halipali, Odisha – 768005',
    coordinates: {
      lat: 21.3845,
      lng: 83.9912,
    },
    googleMapsQuery:
      'https://www.google.com/maps/search/?api=1&query=Punjab+National+Bank+Maneswar+Halipali+Odisha+768005',
    googleMapsEmbed:
      'https://www.google.com/maps?q=Maneswar,Halipali,Odisha+768005,India&output=embed',
  },
  contact: {
    phoneRaw: '9938453555',
    phoneDisplay: '+91 99384 53555',
    telHref: 'tel:+919938453555',
    whatsappHref: 'https://wa.me/919938453555',
    email: 'nani17567@gmail.com',
    mailtoHref: 'mailto:nani17567@gmail.com',
    hours: 'Monday – Saturday: 9:30 AM – 7:00 PM',
  },
  showroomImages: {
    facade: '/images/showroom/showroom-entrance-facade.jpg',
    exteriorImplements: '/images/showroom/showroom-exterior-implements.jpg',
  },
  enquiryBackend: {
    /**
     * Configure VITE_ENQUIRY_ENDPOINT with a live HTTPS endpoint that returns HTTP 200 JSON.
     * When unset, the form transparently directs the visitor to WhatsApp or email rather than faking submission.
     */
    endpointUrl: import.meta.env.VITE_ENQUIRY_ENDPOINT || '',
  },
} as const;

export const OWNERS: OwnerProfile[] = [
  {
    id: 'main-owner',
    fullName: 'M. Veera Muneshwara Rao',
    nickname: 'Nani',
    roleTitle: 'Dealer Principal & Managing Owner',
    initials: 'MVMR',
    photoSlotPath: '/images/owner-nani.jpg',
    bio: 'Over 23 years of hands-on tractor industry experience guiding farmers across Sambalpur and Maneswar toward the right horsepower, drivetrain, and implement pairing.',
    isPrimary: true,
  },
  {
    id: 'co-partner',
    fullName: 'K. Shrihari',
    nickname: 'Babi',
    roleTitle: 'Managing Partner',
    initials: 'KS',
    photoSlotPath: '/images/owner-babi.jpg',
    bio: 'Dedicated to transparent dealership operations, timely tractor delivery, genuine spare-parts availability, and long-term farmer relationships.',
    isPrimary: false,
  },
];
