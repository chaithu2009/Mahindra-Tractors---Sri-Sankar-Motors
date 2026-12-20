import { Suspense, type MutableRefObject, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { MeshReflectorMaterial, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import {
  createBackBrandWallTexture,
  createContactShadowTexture,
  createEntranceSignTexture,
  createNameplateTexture,
  createReceptionSignTexture,
} from './showroomTextures';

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
    image: '/images/showroom-tractors/showroom-yuvo-575-left.png',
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
    image: '/images/showroom-tractors/showroom-arjun-605-left.png',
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
    image: '/images/showroom-tractors/showroom-oja-3140-left.png',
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
    image: '/images/showroom-tractors/showroom-xp575-right.png',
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
    image: '/images/showroom-tractors/showroom-sp475-right.png',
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
    image: '/images/showroom-tractors/showroom-jivo-365-right.png',
  },
];

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothStep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export type ShowroomAnchorKey = 'engine' | 'transmission' | 'hydraulics' | 'fuelFeatures';

export type ShowroomProjectedAnchors = Record<
  ShowroomAnchorKey,
  { x: number; y: number; visible: boolean }
>;

interface TractorDisplayBayProps {
  item: ShowroomTractorItem;
  isHovered: boolean;
  isSelected: boolean;
  shadowTexture: THREE.CanvasTexture;
  onHover: (id: string | null) => void;
  onSelect: (id: string | null) => void;
  onRegisterAnchors: (
    id: string,
    nodes: Record<ShowroomAnchorKey, THREE.Object3D | null>
  ) => void;
}

function TractorDisplayBay({
  item,
  isHovered,
  isSelected,
  shadowTexture,
  onHover,
  onSelect,
  onRegisterAnchors,
}: TractorDisplayBayProps) {
  const bayGroupRef = useRef<THREE.Group>(null);
  const tractorScaleRef = useRef<THREE.Group>(null);
  const anchorEngine = useRef<THREE.Object3D>(null);
  const anchorTransmission = useRef<THREE.Object3D>(null);
  const anchorHydraulics = useRef<THREE.Object3D>(null);
  const anchorFuel = useRef<THREE.Object3D>(null);

  const texture = useTexture(item.image);
  const nameplateTex = useMemo(
    () => createNameplateTexture(item.shortLabel, item.hp, item.drive),
    [item.shortLabel, item.hp, item.drive]
  );

  useEffect(() => {
    onRegisterAnchors(item.id, {
      engine: anchorEngine.current,
      transmission: anchorTransmission.current,
      hydraulics: anchorHydraulics.current,
      fuelFeatures: anchorFuel.current,
    });
  }, [item.id, onRegisterAnchors]);

  useEffect(() => {
    return () => {
      nameplateTex.dispose();
    };
  }, [nameplateTex]);

  useFrame((_, delta) => {
    if (!tractorScaleRef.current) return;
    const targetScale = isSelected ? 1.18 : 1.0;
    const s = THREE.MathUtils.lerp(
      tractorScaleRef.current.scale.x,
      targetScale,
      Math.min(1, delta * 9)
    );
    tractorScaleRef.current.scale.setScalar(s);
  });

  const img = texture.image as { width?: number; height?: number } | undefined;
  const aspect = img?.width && img?.height ? img.width / img.height : 1.38;
  const planeHeight = item.heightMeters;
  const planeWidth = planeHeight * aspect;
  const podiumHeight = 0.14;
  const highlighted = isHovered || isSelected;

  // Center of plaque rests in front of podium facing toward center aisle
  const plaqueX = item.side === 'left' ? 1.75 : -1.75;
  const plaqueYaw = item.side === 'left' ? 1.15 : -1.15;
  const frontSign = item.side === 'left' ? 1 : -1;

  return (
    <group ref={bayGroupRef} position={item.position}>
      {/* Circular Dark Exhibition Podium */}
      <mesh position={[0, podiumHeight / 2, 0]} receiveShadow>
        <cylinderGeometry args={[1.95, 2.08, podiumHeight, 48]} />
        <meshStandardMaterial color="#18191e" roughness={0.38} metalness={0.55} />
      </mesh>

      {/* Top Satin Deck */}
      <mesh position={[0, podiumHeight + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.92, 48]} />
        <meshStandardMaterial color="#23252c" roughness={0.32} metalness={0.45} />
      </mesh>

      {/* Glowing Base Perimeter Ring (highlights crimson when hovered or selected) */}
      <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[isSelected ? 2.02 : 2.06, isSelected ? 2.18 : 2.13, 48]} />
        <meshBasicMaterial
          color={highlighted ? '#E31837' : '#d6b48c'}
          transparent
          opacity={isSelected ? 1.0 : isHovered ? 0.92 : 0.35}
        />
      </mesh>

      {/* Soft Contact Shadow Grounding Tyres onto Podium */}
      <mesh
        position={[0, podiumHeight + 0.008, 0]}
        rotation={[-Math.PI / 2, 0, item.yaw]}
      >
        <planeGeometry args={[planeWidth * 0.92, 2.4]} />
        <meshBasicMaterial map={shadowTexture} transparent depthWrite={false} opacity={0.85} />
      </mesh>

      {/* Overhead Soft Volumetric Spotlight Cone */}
      <mesh position={[0, 2.75, 0]}>
        <cylinderGeometry args={[0.22, 1.85, 4.9, 24, 1, true]} />
        <meshBasicMaterial
          color={isSelected ? '#ffe8ec' : '#fff4e6'}
          transparent
          opacity={isSelected ? 0.095 : isHovered ? 0.055 : 0.024}
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Photorealistic Mahindra Tractor Studio Cutout (Smoothly Enlarges When Selected) */}
      <group ref={tractorScaleRef} position={[0, podiumHeight, 0]}>
        <mesh
          position={[0, planeHeight * 0.5 - 0.03, 0]}
          rotation={[0, item.yaw, 0]}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
            onHover(item.id);
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'default';
            onHover(null);
          }}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(item.id);
          }}
        >
          <planeGeometry args={[planeWidth, planeHeight]} />
          <meshBasicMaterial
            map={texture}
            transparent
            alphaTest={0.14}
            side={THREE.DoubleSide}
          />
          {/* 4 Anchors Relative to Selected Tractor Subsystems */}
          <object3D ref={anchorEngine} position={[frontSign * planeWidth * 0.12, planeHeight * 0.08, 0.05]} />
          <object3D ref={anchorTransmission} position={[frontSign * 0.02, -planeHeight * 0.14, 0.05]} />
          <object3D ref={anchorHydraulics} position={[-frontSign * planeWidth * 0.22, -planeHeight * 0.04, 0.05]} />
          <object3D ref={anchorFuel} position={[-frontSign * planeWidth * 0.08, planeHeight * 0.16, 0.05]} />
        </mesh>
      </group>

      {/* Podium Front Spec Plaque */}
      <group position={[plaqueX, 0.24, 0.4]} rotation={[0, plaqueYaw, 0]}>
        <mesh position={[0, -0.11, 0]}>
          <cylinderGeometry args={[0.025, 0.03, 0.24, 12]} />
          <meshStandardMaterial color="#1a1c22" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.04, 0]} rotation={[-0.45, 0, 0]}>
          <boxGeometry args={[0.88, 0.30, 0.03]} />
          <meshStandardMaterial map={nameplateTex} roughness={0.35} metalness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

interface ShowroomArchitectureProps {
  scrollProgressRef: MutableRefObject<number>;
  hoveredId: string | null;
  selectedId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string | null) => void;
  onUpdateAnchors?: (anchors: ShowroomProjectedAnchors) => void;
}

function ShowroomArchitecture({
  scrollProgressRef,
  hoveredId,
  selectedId,
  onHover,
  onSelect,
  onUpdateAnchors,
}: ShowroomArchitectureProps) {
  const { camera } = useThree();
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const lookAtTarget = useMemo(() => new THREE.Vector3(0, 1.68, -10.5), []);
  const projVec = useMemo(() => new THREE.Vector3(), []);
  const anchorRegistry = useRef<Record<string, Record<ShowroomAnchorKey, THREE.Object3D | null>>>({});

  const registerAnchors = useMemo(
    () => (id: string, nodes: Record<ShowroomAnchorKey, THREE.Object3D | null>) => {
      anchorRegistry.current[id] = nodes;
    },
    []
  );

  const entranceSignTex = useMemo(() => createEntranceSignTexture(), []);
  const backWallTex = useMemo(() => createBackBrandWallTexture(), []);
  const receptionTex = useMemo(() => createReceptionSignTexture(), []);
  const shadowTex = useMemo(() => createContactShadowTexture(), []);
  const twinPeaksTex = useTexture('/images/showroom/mahindra-twin-peaks-platinum.png');

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  useEffect(() => {
    return () => {
      entranceSignTex.dispose();
      backWallTex.dispose();
      receptionTex.dispose();
      shadowTex.dispose();
    };
  }, [entranceSignTex, backWallTex, receptionTex, shadowTex]);

  useFrame((_, delta) => {
    const p = clamp01(scrollProgressRef.current);

    // 1. Sliding Double Glass Entrance Doors open between p = 0.10 -> 0.44
    const doorOpen = smoothStep(0.10, 0.44, p);
    const slideOffset = doorOpen * 2.95;

    if (leftDoorRef.current) {
      leftDoorRef.current.position.x = THREE.MathUtils.lerp(
        leftDoorRef.current.position.x,
        -1.62 - slideOffset,
        Math.min(1, delta * 12)
      );
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.position.x = THREE.MathUtils.lerp(
        rightDoorRef.current.position.x,
        1.62 + slideOffset,
        Math.min(1, delta * 12)
      );
    }

    // 2. Camera Walkthrough: Outside Entrance (17.6) -> Open Doorway (10.2) -> Wide Interior (8.35)
    // Ending at z = 8.35 frames ALL 6 Mahindra tractors simultaneously without side clipping.
    const walkCurve = smoothStep(0.02, 0.96, p);
    const targetZ = THREE.MathUtils.lerp(17.6, 8.35, walkCurve);
    const targetY = THREE.MathUtils.lerp(1.92, 1.76, walkCurve) - pointerRef.current.y * 0.08;
    const targetX = pointerRef.current.x * 0.25;

    const damp = Math.min(1, delta * 10);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, damp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, damp);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, damp);

    lookAtTarget.set(pointerRef.current.x * 0.45, 1.65 - pointerRef.current.y * 0.12, -11.0);
    camera.lookAt(lookAtTarget);

    // 3. Project selected tractor anchors to screen coordinates for flow-chart leader lines
    if (selectedId && onUpdateAnchors) {
      const nodes = anchorRegistry.current[selectedId];
      if (nodes) {
        const mapPt = (obj: THREE.Object3D | null) => {
          if (!obj) return { x: 0.5, y: 0.5, visible: false };
          obj.getWorldPosition(projVec);
          projVec.project(camera);
          return {
            x: (projVec.x + 1) * 0.5,
            y: (1 - projVec.y) * 0.5,
            visible: projVec.z < 1,
          };
        };
        onUpdateAnchors({
          engine: mapPt(nodes.engine),
          transmission: mapPt(nodes.transmission),
          hydraulics: mapPt(nodes.hydraulics),
          fuelFeatures: mapPt(nodes.fuelFeatures),
        });
      }
    }
  });

  return (
    <>
      <color attach="background" args={['#0d0e12']} />
      <fog attach="fog" args={['#0d0e12', 20, 42]} />

      {/* Balanced Architectural Interior & Exterior Lighting */}
      <ambientLight intensity={0.88} color="#f5f3ef" />
      <hemisphereLight args={['#ffffff', '#26282e', 0.72]} />
      <directionalLight position={[0, 7, 15]} intensity={1.15} color="#fff7ed" />
      <pointLight position={[0, 4.4, 3.0]} intensity={14} distance={18} color="#fff9f0" />
      <pointLight position={[0, 4.4, -5.0]} intensity={14} distance={18} color="#fff9f0" />
      <pointLight position={[0, 3.8, -12.0]} intensity={18} distance={14} color="#ff334b" />

      {/* Glossy Reflective Interior Showroom Floor (Clicking aisle space deselects tractor) */}
      <mesh
        position={[0, 0, -2.1]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        onClick={() => onSelect(null)}
      >
        <planeGeometry args={[20.5, 25.0]} />
        <MeshReflectorMaterial
          blur={[240, 60]}
          resolution={512}
          mixBlur={0.9}
          mixStrength={24}
          roughness={0.28}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.35}
          color="#383b42"
          metalness={0.42}
          mirror={0.6}
        />
      </mesh>

      {/* Exterior Forecourt Concrete Apron (Outside the Entrance) */}
      <mesh position={[0, -0.01, 16.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[28, 13]} />
        <meshStandardMaterial color="#1f2127" roughness={0.78} metalness={0.18} />
      </mesh>

      {/* Center Welcome Entry Mat (Matches Reference Video Threshold) */}
      <mesh position={[0, 0.008, 11.0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.4, 2.2]} />
        <meshStandardMaterial color="#141519" roughness={0.92} />
      </mesh>

      {/* Architectural Ceiling & Recessed Cove Illumination */}
      <mesh position={[0, 5.45, -2.1]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20.5, 25.0]} />
        <meshStandardMaterial color="#1f2127" roughness={0.85} />
      </mesh>

      {/* Glowing Ceiling Cove Strips Left & Right */}
      {[-5.6, 5.6].map((xPos) => (
        <mesh key={`cove-${xPos}`} position={[xPos, 5.4, -2.1]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.24, 23.0]} />
          <meshBasicMaterial color="#fff7ec" />
        </mesh>
      ))}
      <mesh position={[0, 5.4, -12.6]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[11.2, 0.22]} />
        <meshBasicMaterial color="#fff7ec" />
      </mesh>

      {/* Black Track Lighting Rails & Spotlight Cans Above Tractor Rows */}
      {[-4.25, 4.25].map((xRail) => (
        <group key={`rail-${xRail}`}>
          <mesh position={[xRail, 5.18, -2.9]}>
            <boxGeometry args={[0.14, 0.10, 17.5]} />
            <meshStandardMaterial color="#111216" metalness={0.8} roughness={0.3} />
          </mesh>
          {[2.2, -2.9, -8.0].map((zCan) => (
            <group key={`can-${xRail}-${zCan}`} position={[xRail, 5.02, zCan]}>
              <mesh>
                <cylinderGeometry args={[0.09, 0.09, 0.26, 16]} />
                <meshStandardMaterial color="#0c0d10" metalness={0.85} roughness={0.25} />
              </mesh>
              <mesh position={[0, -0.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.075, 16]} />
                <meshBasicMaterial color="#fff4e0" />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Left & Right Architectural Matte Walls + Mahindra Red Accent Bays */}
      {[-9.6, 9.6].map((xWall) => (
        <group key={`wall-${xWall}`}>
          <mesh position={[xWall, 2.7, -2.1]} rotation={[0, xWall < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
            <planeGeometry args={[25.0, 5.5]} />
            <meshStandardMaterial color="#2c2f36" roughness={0.78} metalness={0.12} />
          </mesh>
          {[2.2, -2.9, -8.0].map((zBay) => (
            <group
              key={`bay-${xWall}-${zBay}`}
              position={[xWall < 0 ? -9.52 : 9.52, 2.45, zBay]}
              rotation={[0, xWall < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
            >
              <mesh>
                <planeGeometry args={[2.1, 3.6]} />
                <meshStandardMaterial color="#c91224" emissive="#55060f" emissiveIntensity={0.7} roughness={0.45} />
              </mesh>
              <mesh position={[0, 1.84, 0.02]}>
                <planeGeometry args={[2.1, 0.05]} />
                <meshBasicMaterial color="#fff3e6" />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Far Back Mahindra Feature Wall + Reception Counter */}
      <group position={[0, 2.7, -14.3]}>
        <mesh position={[0, 0, -0.05]}>
          <planeGeometry args={[20.2, 5.6]} />
          <meshStandardMaterial color="#18191f" roughness={0.75} />
        </mesh>
        {/* Glowing Mahindra Red Focal Wall */}
        <mesh position={[0, 0.1, 0.02]}>
          <planeGeometry args={[8.8, 4.4]} />
          <meshBasicMaterial map={backWallTex} />
        </mesh>
        {/* Genuine Polished Platinum Mahindra Twin Peaks Emblem */}
        <mesh position={[0, 0.86, 0.06]}>
          <planeGeometry args={[1.65, 1.04]} />
          <meshBasicMaterial map={twinPeaksTex} transparent alphaTest={0.05} />
        </mesh>
      </group>

      {/* Showroom Reception Desk */}
      <group position={[0, 0.55, -12.6]}>
        <mesh>
          <boxGeometry args={[3.8, 1.1, 0.72]} />
          <meshStandardMaterial color="#14151a" roughness={0.42} metalness={0.45} />
        </mesh>
        <mesh position={[0, 0.02, 0.37]}>
          <planeGeometry args={[3.1, 0.78]} />
          <meshBasicMaterial map={receptionTex} />
        </mesh>
      </group>

      {/* =====================================================================
          FRONT ARCHITECTURAL GLASS FACADE & SLIDING ENTRANCE DOORS (z = 10.2)
         ===================================================================== */}
      <group position={[0, 0, 10.2]}>
        {/* Structural Charcoal Architectural Columns */}
        {[-3.45, 3.45, -9.6, 9.6].map((xCol) => (
          <mesh key={`col-${xCol}`} position={[xCol, 2.75, 0]}>
            <boxGeometry args={[0.48, 5.5, 0.52]} />
            <meshStandardMaterial color="#181a20" roughness={0.35} metalness={0.7} />
          </mesh>
        ))}

        {/* Upper Illuminated Mahindra Entrance Header Fascia (Clearly Visible Above Glass Doors) */}
        <mesh position={[0, 4.08, 0.16]}>
          <boxGeometry args={[7.4, 0.96, 0.38]} />
          <meshStandardMaterial color="#111216" roughness={0.32} metalness={0.6} />
        </mesh>
        <mesh position={[0, 4.08, 0.36]}>
          <planeGeometry args={[7.2, 0.90]} />
          <meshBasicMaterial map={entranceSignTex} />
        </mesh>
        {/* Genuine Red-Tinted Twin Peaks Emblem on Exterior Entrance Header */}
        <mesh position={[-2.18, 4.10, 0.38]}>
          <planeGeometry args={[1.05, 0.66]} />
          <meshBasicMaterial map={twinPeaksTex} color="#ff243c" transparent alphaTest={0.05} />
        </mesh>

        {/* Left & Right Fixed Exterior Glass Display Windows */}
        {[-6.55, 6.55].map((xWin) => (
          <group key={`win-${xWin}`} position={[xWin, 2.55, 0]}>
            <mesh>
              <planeGeometry args={[5.8, 5.0]} />
              <meshPhysicalMaterial
                color="#cfe6f5"
                transparent
                opacity={0.14}
                roughness={0.08}
                metalness={0.1}
                reflectivity={0.95}
                depthWrite={false}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Horizontal Architectural Window Mullion */}
            <mesh position={[0, 1.25, 0]}>
              <boxGeometry args={[5.8, 0.09, 0.12]} />
              <meshStandardMaterial color="#17191f" metalness={0.8} roughness={0.3} />
            </mesh>
          </group>
        ))}

        {/* LEFT SLIDING GLASS ENTRANCE DOOR */}
        <group ref={leftDoorRef} position={[-1.62, 1.78, 0.05]}>
          {/* Glass Pane */}
          <mesh>
            <planeGeometry args={[3.1, 3.48]} />
            <meshPhysicalMaterial
              color="#d8eefc"
              transparent
              opacity={0.22}
              roughness={0.05}
              metalness={0.15}
              reflectivity={0.95}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Aluminum Stiles & Rails */}
          <mesh position={[-1.56, 0, 0]}>
            <boxGeometry args={[0.11, 3.58, 0.1]} />
            <meshStandardMaterial color="#121418" metalness={0.82} roughness={0.28} />
          </mesh>
          <mesh position={[1.56, 0, 0]}>
            <boxGeometry args={[0.11, 3.58, 0.1]} />
            <meshStandardMaterial color="#121418" metalness={0.82} roughness={0.28} />
          </mesh>
          <mesh position={[0, 1.76, 0]}>
            <boxGeometry args={[3.22, 0.13, 0.1]} />
            <meshStandardMaterial color="#121418" metalness={0.82} roughness={0.28} />
          </mesh>
          <mesh position={[0, -1.74, 0]}>
            <boxGeometry args={[3.22, 0.13, 0.1]} />
            <meshStandardMaterial color="#121418" metalness={0.82} roughness={0.28} />
          </mesh>
          {/* Brushed Chrome Push Handle */}
          <mesh position={[1.34, -0.1, 0.1]}>
            <cylinderGeometry args={[0.024, 0.024, 1.05, 16]} />
            <meshStandardMaterial color="#e2e5eb" metalness={0.95} roughness={0.18} />
          </mesh>
        </group>

        {/* RIGHT SLIDING GLASS ENTRANCE DOOR */}
        <group ref={rightDoorRef} position={[1.62, 1.78, 0.05]}>
          <mesh>
            <planeGeometry args={[3.1, 3.48]} />
            <meshPhysicalMaterial
              color="#d8eefc"
              transparent
              opacity={0.22}
              roughness={0.05}
              metalness={0.15}
              reflectivity={0.95}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[-1.56, 0, 0]}>
            <boxGeometry args={[0.11, 3.58, 0.1]} />
            <meshStandardMaterial color="#121418" metalness={0.82} roughness={0.28} />
          </mesh>
          <mesh position={[1.56, 0, 0]}>
            <boxGeometry args={[0.11, 3.58, 0.1]} />
            <meshStandardMaterial color="#121418" metalness={0.82} roughness={0.28} />
          </mesh>
          <mesh position={[0, 1.76, 0]}>
            <boxGeometry args={[3.22, 0.13, 0.1]} />
            <meshStandardMaterial color="#121418" metalness={0.82} roughness={0.28} />
          </mesh>
          <mesh position={[0, -1.74, 0]}>
            <boxGeometry args={[3.22, 0.13, 0.1]} />
            <meshStandardMaterial color="#121418" metalness={0.82} roughness={0.28} />
          </mesh>
          <mesh position={[-1.34, -0.1, 0.1]}>
            <cylinderGeometry args={[0.024, 0.024, 1.05, 16]} />
            <meshStandardMaterial color="#e2e5eb" metalness={0.95} roughness={0.18} />
          </mesh>
        </group>
      </group>

      {/* =====================================================================
          ALL 6 STATIONARY MAHINDRA TRACTORS ON SIMULTANEOUS PODIUM ROWS
         ===================================================================== */}
      {SHOWROOM_TRACTORS.map((item) => (
        <TractorDisplayBay
          key={item.id}
          item={item}
          isHovered={hoveredId === item.id}
          isSelected={selectedId === item.id}
          shadowTexture={shadowTex}
          onHover={onHover}
          onSelect={onSelect}
          onRegisterAnchors={registerAnchors}
        />
      ))}
    </>
  );
}

interface ShowroomWalkthrough3DProps {
  scrollProgressRef: MutableRefObject<number>;
  hoveredId: string | null;
  selectedId: string | null;
  active?: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string | null) => void;
  onUpdateAnchors?: (anchors: ShowroomProjectedAnchors) => void;
}

export function ShowroomWalkthrough3D({
  scrollProgressRef,
  hoveredId,
  selectedId,
  active = true,
  onHover,
  onSelect,
  onUpdateAnchors,
}: ShowroomWalkthrough3DProps) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'demand'}
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.92, 17.6], fov: 52, near: 0.2, far: 80 }}
      gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping }}
      onPointerMissed={() => onSelect(null)}
      className="w-full h-full"
    >
      <Suspense fallback={null}>
        <ShowroomArchitecture
          scrollProgressRef={scrollProgressRef}
          hoveredId={hoveredId}
          selectedId={selectedId}
          onHover={onHover}
          onSelect={onSelect}
          onUpdateAnchors={onUpdateAnchors}
        />
      </Suspense>
    </Canvas>
  );
}
