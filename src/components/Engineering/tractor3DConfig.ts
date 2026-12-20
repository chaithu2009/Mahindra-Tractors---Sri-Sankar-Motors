export type AssemblyId =
  | 'bonnet'
  | 'cooling'
  | 'frontAxle'
  | 'engine'
  | 'operator'
  | 'hydraulics'
  | 'transmission';

export interface AssemblySpec {
  id: AssemblyId;
  label: string;
  description: string;
  boxX: number;
  boxY: number;
  staggerStart: number;
}

export const MECHANICAL_ASSEMBLIES: AssemblySpec[] = [
  {
    id: 'bonnet',
    label: 'Bonnet, Grille & Exhaust',
    description: 'Sculpted red hood, chrome split grille, twin headlamps, and exhaust stack.',
    boxX: 14,
    boxY: 20,
    staggerStart: 0.22,
  },
  {
    id: 'cooling',
    label: 'Radiator & Cooling Shroud',
    description: 'Vertical honeycomb radiator core revealed beneath the raised bonnet.',
    boxX: 14,
    boxY: 38,
    staggerStart: 0.26,
  },
  {
    id: 'frontAxle',
    label: '4WD Front Axle & Deep-Lug Tyres',
    description: 'Metallic silver rims with protruding black planetary hubs and lugged tyres.',
    boxX: 14,
    boxY: 56,
    staggerStart: 0.30,
  },
  {
    id: 'engine',
    label: 'Diesel Engine Assembly',
    description: 'High-torque diesel powerplant with injection system, alternator, and filter.',
    boxX: 46,
    boxY: 14,
    staggerStart: 0.28,
  },
  {
    id: 'operator',
    label: 'Operator Station & ROPS Arch',
    description: 'Contoured black seat, steering column, curved red fenders, and ROPS bar.',
    boxX: 85,
    boxY: 22,
    staggerStart: 0.33,
  },
  {
    id: 'hydraulics',
    label: 'Rear Fender & Hydraulic Linkage',
    description: 'Heavy rear hitch lift arms and precision depth-control housing.',
    boxX: 85,
    boxY: 42,
    staggerStart: 0.37,
  },
  {
    id: 'transmission',
    label: 'Drivetrain & Rear Wheel Assembly',
    description: 'Bellhousing, constant-mesh transmission, rear differential, and silver-rim tyre.',
    boxX: 85,
    boxY: 62,
    staggerStart: 0.41,
  },
];
