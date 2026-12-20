import { Suspense, type MutableRefObject, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { MECHANICAL_ASSEMBLIES, type AssemblyId } from './tractor3DConfig';

export type { AssemblyId };

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothStep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export interface CalloutScreenPoint {
  x: number;
  y: number;
  visible: boolean;
}

export type CalloutProjectionCallback = (
  points: Record<AssemblyId, CalloutScreenPoint>,
  explodeAmount: number
) => void;

interface SceneProps {
  progressRef: MutableRefObject<number>;
  onUpdateCallouts: CalloutProjectionCallback;
  onReady?: () => void;
}

const PLANE_W = 6.2;
const PLANE_H = PLANE_W * (756 / 1344); // Exact 1344x756 aspect ratio

const RECON_TEXTURES = [
  '/images/reconstruction/parts/tractor-complete.webp',
  '/images/reconstruction/parts/part-bonnet.webp',
  '/images/reconstruction/parts/part-operator.webp',
  '/images/reconstruction/parts/part-core-engine.webp',
  '/images/reconstruction/parts/part-wheel-front-l.webp',
  '/images/reconstruction/parts/part-wheel-front-r.webp',
  '/images/reconstruction/parts/part-wheel-rear.webp',
] as const;

useTexture.preload(RECON_TEXTURES as unknown as string[]);

function PhotoLayered575Scene({ progressRef, onUpdateCallouts, onReady }: SceneProps) {
  const { camera } = useThree();
  const notifiedReadyRef = useRef(false);

  const rootRef = useRef<THREE.Group>(null);
  const completeGroupRef = useRef<THREE.Group>(null);
  const explodedGroupRef = useRef<THREE.Group>(null);

  const completeMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const bonnetMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const operatorMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const coreMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const wheelFLMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const wheelFRMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const wheelRMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const bonnetRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const operatorRef = useRef<THREE.Group>(null);
  const wheelFLRef = useRef<THREE.Group>(null);
  const wheelFRRef = useRef<THREE.Group>(null);
  const wheelRRef = useRef<THREE.Group>(null);

  const anchorRefs = useRef<Record<AssemblyId, THREE.Object3D | null>>({
    bonnet: null,
    cooling: null,
    frontAxle: null,
    engine: null,
    operator: null,
    hydraulics: null,
    transmission: null,
  });

  const projVec = useMemo(() => new THREE.Vector3(), []);
  const lookAtVec = useMemo(() => new THREE.Vector3(0, -0.05, 0), []);

  const [
    texComplete,
    texBonnet,
    texOperator,
    texCore,
    texWheelFL,
    texWheelFR,
    texWheelR,
  ] = useTexture([
    '/images/reconstruction/parts/tractor-complete.webp',
    '/images/reconstruction/parts/part-bonnet.webp',
    '/images/reconstruction/parts/part-operator.webp',
    '/images/reconstruction/parts/part-core-engine.webp',
    '/images/reconstruction/parts/part-wheel-front-l.webp',
    '/images/reconstruction/parts/part-wheel-front-r.webp',
    '/images/reconstruction/parts/part-wheel-rear.webp',
  ]);

  useMemo(() => {
    for (const tex of [
      texComplete,
      texBonnet,
      texOperator,
      texCore,
      texWheelFL,
      texWheelFR,
      texWheelR,
    ]) {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
    }
  }, [texComplete, texBonnet, texOperator, texCore, texWheelFL, texWheelFR, texWheelR]);

  useFrame((_, delta) => {
    if (!notifiedReadyRef.current) {
      notifiedReadyRef.current = true;
      onReady?.();
    }
    const p = clamp01(progressRef.current);
    const damp = Math.min(1, delta * 24);

    // 1. Cross-fade complete photorealistic tractor <-> 3D separated sub-assembly layers
    const sepIn = smoothStep(0.10, 0.24, p);
    const sepOut = 1 - smoothStep(0.78, 0.92, p);
    const explodedVis = sepIn * sepOut;
    const completeVis = 1 - smoothStep(0.12, 0.22, p) + smoothStep(0.80, 0.90, p);

    // Smooth 3D mechanical spread curve peaking cleanly across 38%..62%
    const spread = smoothStep(0.16, 0.46, p) * (1 - smoothStep(0.56, 0.86, p));

    // Gentle 3D depth parallax during exploded state (zero unwanted camera zoom)
    const targetRotY = Math.sin(spread * Math.PI * 0.5) * 0.14;
    const targetRotX = spread * 0.04;

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, damp);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, damp);
      // Slight upward framing shift at peak explosion so lower wheel stays cleanly clear
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        -0.16 + spread * 0.04,
        damp
      );
    }

    if (completeGroupRef.current) completeGroupRef.current.visible = completeVis > 0.01;
    if (explodedGroupRef.current) explodedGroupRef.current.visible = explodedVis > 0.01;

    if (completeMatRef.current) completeMatRef.current.opacity = clamp01(completeVis);
    for (const mat of [
      bonnetMatRef.current,
      operatorMatRef.current,
      coreMatRef.current,
      wheelFLMatRef.current,
      wheelFRMatRef.current,
      wheelRMatRef.current,
    ]) {
      if (mat) mat.opacity = clamp01(explodedVis);
    }

    // Restrained scroll-locked micro-shimmer strictly while moving
    const isMoving = spread > 0.02 && spread < 0.96;
    const jitter = (ph: number) => (isMoving ? Math.sin(p * Math.PI * 24 + ph) * 0.004 : 0);

    // 2. Genuine 3D Outward + Slightly Upward Separation across (X, Y, Z) Depth Axes
    bonnetRef.current?.position.set(-0.10 * spread, 0.30 * spread + jitter(0.2), 0.28 * spread);
    if (bonnetRef.current) bonnetRef.current.rotation.z = 0.025 * spread;

    operatorRef.current?.position.set(0.10 * spread, 0.26 * spread + jitter(1.2), 0.14 * spread);
    coreRef.current?.position.set(0, 0.04 * spread + jitter(2.1), -0.10 * spread);

    wheelFLRef.current?.position.set(-0.22 * spread, 0.04 * spread + jitter(2.9), -0.18 * spread);
    wheelFRRef.current?.position.set(0.04 * spread, -0.02 * spread + jitter(3.6), 0.38 * spread);
    wheelRRef.current?.position.set(0.24 * spread, 0.06 * spread + jitter(4.3), 0.18 * spread);

    // 3. Fixed Consistent Camera Perspective (Portrait responsive scaling only)
    const isPortrait = camera instanceof THREE.PerspectiveCamera && camera.aspect < 0.85;
    const fovTarget = isPortrait ? 52 : 34;
    if (camera instanceof THREE.PerspectiveCamera && camera.fov !== fovTarget) {
      camera.fov = fovTarget;
      camera.updateProjectionMatrix();
    }
    camera.position.set(0, isPortrait ? 0.04 : -0.02, isPortrait ? 13.2 : 5.68);
    camera.lookAt(lookAtVec);

    // 4. Project World Anchors for SVG Callouts
    const points = {} as Record<AssemblyId, CalloutScreenPoint>;
    for (const spec of MECHANICAL_ASSEMBLIES) {
      const obj = anchorRefs.current[spec.id];
      if (!obj) {
        points[spec.id] = { x: 0.5, y: 0.5, visible: false };
        continue;
      }
      obj.getWorldPosition(projVec);
      projVec.project(camera);
      points[spec.id] = {
        x: (projVec.x + 1) * 0.5,
        y: (1 - projVec.y) * 0.5,
        visible: projVec.z < 1 && spread > 0.22,
      };
    }

    onUpdateCallouts(points, spread);
  });

  return (
    <group ref={rootRef} position={[0, -0.16, 0]}>
      {/* COMPLETE ASSEMBLED MAHINDRA 575 DI (0% and 100% matching Perfection photo) */}
      <group ref={completeGroupRef}>
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[PLANE_W, PLANE_H]} />
          <meshBasicMaterial ref={completeMatRef} map={texComplete} transparent alphaTest={0.04} />
        </mesh>
      </group>

      {/* SEPARATED PHOTOREALISTIC 3D SUB-ASSEMBLIES (20% - 80% Exploded View) */}
      <group ref={explodedGroupRef} visible={false}>
        {/* Exposed Radiator, 4-Cyl Diesel Engine, Chassis & Drivetrain */}
        <group ref={coreRef}>
          <object3D
            ref={(el) => {
              anchorRefs.current.cooling = el;
            }}
            position={[-0.78, 0.14, 0.04]}
          />
          <object3D
            ref={(el) => {
              anchorRefs.current.engine = el;
            }}
            position={[-0.12, 0.18, 0.04]}
          />
          <mesh position={[0, 0, 0]}>
            <planeGeometry args={[PLANE_W, PLANE_H]} />
            <meshBasicMaterial
              ref={coreMatRef}
              map={texCore}
              transparent
              alphaTest={0.04}
              depthWrite={false}
            />
          </mesh>
        </group>

        {/* Sculpted Hood, Chrome Grille, Headlamps & Exhaust Stack */}
        <group ref={bonnetRef}>
          <object3D
            ref={(el) => {
              anchorRefs.current.bonnet = el;
            }}
            position={[-0.78, 0.68, 0.06]}
          />
          <mesh position={[0, 0, 0.06]}>
            <planeGeometry args={[PLANE_W, PLANE_H]} />
            <meshBasicMaterial
              ref={bonnetMatRef}
              map={texBonnet}
              transparent
              alphaTest={0.04}
              depthWrite={false}
            />
          </mesh>
        </group>

        {/* Operator Station, Steering Wheel, Curved Fenders & ROPS Arch */}
        <group ref={operatorRef}>
          <object3D
            ref={(el) => {
              anchorRefs.current.operator = el;
            }}
            position={[0.74, 0.64, 0.06]}
          />
          <object3D
            ref={(el) => {
              anchorRefs.current.hydraulics = el;
            }}
            position={[1.18, 0.20, 0.06]}
          />
          <mesh position={[0, 0, 0.04]}>
            <planeGeometry args={[PLANE_W, PLANE_H]} />
            <meshBasicMaterial
              ref={operatorMatRef}
              map={texOperator}
              transparent
              alphaTest={0.04}
              depthWrite={false}
            />
          </mesh>
        </group>

        {/* Far Front 4WD Deep-Lug Wheel */}
        <group ref={wheelFLRef}>
          <mesh position={[0, 0, -0.04]}>
            <planeGeometry args={[PLANE_W, PLANE_H]} />
            <meshBasicMaterial
              ref={wheelFLMatRef}
              map={texWheelFL}
              transparent
              alphaTest={0.04}
              depthWrite={false}
            />
          </mesh>
        </group>

        {/* Near Front 4WD Deep-Lug Wheel */}
        <group ref={wheelFRRef}>
          <object3D
            ref={(el) => {
              anchorRefs.current.frontAxle = el;
            }}
            position={[0.42, -0.68, 0.14]}
          />
          <mesh position={[0, 0, 0.12]}>
            <planeGeometry args={[PLANE_W, PLANE_H]} />
            <meshBasicMaterial
              ref={wheelFRMatRef}
              map={texWheelFR}
              transparent
              alphaTest={0.04}
              depthWrite={false}
            />
          </mesh>
        </group>

        {/* Rear Left Silver-Rimmed Deep-Lug Wheel */}
        <group ref={wheelRRef}>
          <object3D
            ref={(el) => {
              anchorRefs.current.transmission = el;
            }}
            position={[1.82, -0.30, 0.10]}
          />
          <mesh position={[0, 0, 0.08]}>
            <planeGeometry args={[PLANE_W, PLANE_H]} />
            <meshBasicMaterial
              ref={wheelRMatRef}
              map={texWheelR}
              transparent
              alphaTest={0.04}
              depthWrite={false}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

interface Tractor575CanvasProps {
  progressRef: MutableRefObject<number>;
  onUpdateCallouts: CalloutProjectionCallback;
  onReady?: () => void;
}

export function Tractor575Canvas({
  progressRef,
  onUpdateCallouts,
  onReady,
}: Tractor575CanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, -0.02, 5.68], fov: 34, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.NoToneMapping,
      }}
      className="w-full h-full"
    >
      <Suspense fallback={null}>
        <PhotoLayered575Scene
          progressRef={progressRef}
          onUpdateCallouts={onUpdateCallouts}
          onReady={onReady}
        />
      </Suspense>
    </Canvas>
  );
}
