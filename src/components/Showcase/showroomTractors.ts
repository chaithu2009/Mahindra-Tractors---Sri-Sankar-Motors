export interface ShowroomTractorItem {
  id: string;
  name: string;
  shortLabel: string;
  hp: string;
  drive: string;
  side: 'left' | 'right';
  position: [number, number, number];
  yaw: number;
  heightMeters: number;
  image: string;
}

export const SHOWROOM_TRACTORS: ShowroomTractorItem[] = [
  {
    id: 'yuvo-tech-plus-575',
    name: 'Mahindra Yuvo Tech+ 575 DI',
    shortLabel: 'Yuvo Tech+ 575 DI',
    hp: '47 HP',
    drive: '4WD',
    side: 'left',
    position: [-4.25, 0, 2.2],
    yaw: 0.44,
    heightMeters: 2.48,
    image: '/images/showroom-tractors/showroom-yuvo-575-left.webp',
  },
  {
    id: 'arjun-novo-605-di-i',
    name: 'Mahindra Arjun Novo 605 DI-i',
    shortLabel: 'Arjun Novo 605 DI-i',
    hp: '57 HP',
    drive: '2WD / Heavy',
    side: 'left',
    position: [-4.25, 0, -2.9],
    yaw: 0.42,
    heightMeters: 2.56,
    image: '/images/showroom-tractors/showroom-arjun-605-left.webp',
  },
  {
    id: 'oja-3140',
    name: 'Mahindra OJA 3140',
    shortLabel: 'Mahindra OJA 3140',
    hp: '40 HP',
    drive: '4WD Compact',
    side: 'left',
    position: [-4.25, 0, -8.0],
    yaw: 0.40,
    heightMeters: 2.24,
    image: '/images/showroom-tractors/showroom-oja-3140-left.webp',
  },
  {
    id: '575-di-xp-plus',
    name: 'Mahindra 575 DI XP Plus',
    shortLabel: '575 DI XP Plus',
    hp: '47 HP',
    drive: '2WD · ELS',
    side: 'right',
    position: [4.25, 0, 2.2],
    yaw: -0.44,
    heightMeters: 2.44,
    image: '/images/showroom-tractors/showroom-xp575-right.webp',
  },
  {
    id: '475-di-sp-plus',
    name: 'Mahindra 475 DI SP Plus',
    shortLabel: '475 DI SP Plus',
    hp: '44 HP',
    drive: '2WD · SP Plus',
    side: 'right',
    position: [4.25, 0, -2.9],
    yaw: -0.42,
    heightMeters: 2.40,
    image: '/images/showroom-tractors/showroom-sp475-right.webp',
  },
  {
    id: 'jivo-365-di-4wd',
    name: 'Mahindra JIVO 365 DI 4WD',
    shortLabel: 'JIVO 365 DI 4WD',
    hp: '36 HP',
    drive: '4WD Paddy',
    side: 'right',
    position: [4.25, 0, -8.0],
    yaw: -0.40,
    heightMeters: 2.22,
    image: '/images/showroom-tractors/showroom-jivo-365-right.webp',
  },
];
