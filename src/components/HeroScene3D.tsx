import React, { Component, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useIsMobile, useLowPowerDevice, useReducedMotion } from '../hooks/useReducedMotion';
import { HeroSceneFallback } from './HeroSceneFallback';

/* --------------------------------------------------------------------------
   ErrorBoundary for WebGL Canvas
   -------------------------------------------------------------------------- */
class SceneErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return <HeroSceneFallback />;
    return this.props.children;
  }
}

/* --------------------------------------------------------------------------
   3-DOF Flexible-Link Manipulator (responds smoothly to mouse pointer)
   -------------------------------------------------------------------------- */
const FlexibleArm3DOF: React.FC<{
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  isMobile: boolean;
}> = ({ pointerRef, reducedMotion, isMobile }) => {
  const baseRef = useRef<THREE.Group>(null);
  const shoulderRef = useRef<THREE.Group>(null);
  const elbowRef = useRef<THREE.Group>(null);
  const flexRefs = useRef<(THREE.Mesh | null)[]>([]);
  const segments = isMobile ? 5 : 8;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const targetYaw = reducedMotion ? 0.35 : 0.35 + pointerRef.current.x * 0.55 + Math.sin(t * 0.45) * 0.14;
    const targetPitch = reducedMotion ? 0.25 : 0.22 + pointerRef.current.y * 0.28 + Math.cos(t * 0.6) * 0.08;

    if (baseRef.current) {
      baseRef.current.rotation.y = THREE.MathUtils.lerp(baseRef.current.rotation.y, targetYaw, 0.06);
    }
    if (shoulderRef.current) {
      shoulderRef.current.rotation.z = THREE.MathUtils.lerp(shoulderRef.current.rotation.z, targetPitch, 0.06);
    }
    if (elbowRef.current) {
      const targetElbow = reducedMotion ? -0.55 : -0.55 + pointerRef.current.y * 0.22;
      elbowRef.current.rotation.z = THREE.MathUtils.lerp(elbowRef.current.rotation.z, targetElbow, 0.06);
    }

    // Flexible TPU link Euler-Bernoulli first-mode bending oscillation
    flexRefs.current.forEach((seg, idx) => {
      if (!seg) return;
      const u = (idx + 1) / segments;
      const bend = reducedMotion
        ? u * 0.04
        : Math.sin(t * 3.1 - u * 1.4) * 0.075 * u + pointerRef.current.x * 0.04 * u;
      seg.position.y = u * 1.05;
      seg.position.x = Math.sin(bend) * 0.35 * u;
      seg.rotation.z = -bend * 1.3;
    });
  });

  return (
    <group position={[-1.55, -1.05, 0.45]} scale={0.82}>
      {/* Mounting base */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.42, 0.48, 0.16, 24]} />
        <meshStandardMaterial color="#1B212B" metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.17, 0]}>
        <cylinderGeometry args={[0.32, 0.34, 0.04, 24]} />
        <meshStandardMaterial color="#2CC5FF" emissive="#2CC5FF" emissiveIntensity={0.4} />
      </mesh>

      {/* DOF 1: Turret Yaw */}
      <group ref={baseRef} position={[0, 0.2, 0]}>
        <mesh position={[0, 0.18, 0]}>
          <boxGeometry args={[0.36, 0.32, 0.34]} />
          <meshStandardMaterial color="#232A35" metalness={0.5} roughness={0.4} />
        </mesh>

        {/* DOF 2: Shoulder Servo + Rigid Link */}
        <group ref={shoulderRef} position={[0, 0.34, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.38, 16]} />
            <meshStandardMaterial color="#FF6B1A" metalness={0.35} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.56, 0]}>
            <boxGeometry args={[0.16, 1.08, 0.14]} />
            <meshStandardMaterial color="#9BA5B4" metalness={0.8} roughness={0.25} />
          </mesh>

          {/* DOF 3: Elbow + Visibly Flexible TPU Link */}
          <group ref={elbowRef} position={[0, 1.1, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.11, 0.11, 0.28, 16]} />
              <meshStandardMaterial color="#2CC5FF" metalness={0.4} roughness={0.35} />
            </mesh>

            {/* Articulated flexible TPU beam segments */}
            {Array.from({ length: segments }).map((_, idx) => (
              <mesh
                key={idx}
                ref={(el) => {
                  flexRefs.current[idx] = el;
                }}
                position={[0, ((idx + 1) / segments) * 1.05, 0]}
              >
                <boxGeometry args={[0.11 - idx * 0.005, 0.12, 0.075]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? '#FF6B1A' : '#FF8847'}
                  roughness={0.55}
                  metalness={0.15}
                />
              </mesh>
            ))}

            {/* IMU + End-effector sensor tip */}
            <group position={[0, 1.14, 0]}>
              <mesh>
                <boxGeometry args={[0.16, 0.1, 0.16]} />
                <meshStandardMaterial color="#183226" metalness={0.4} roughness={0.4} />
              </mesh>
              <mesh position={[0, 0.07, 0]}>
                <sphereGeometry args={[0.04, 12, 12]} />
                <meshStandardMaterial
                  color="#2BD97C"
                  emissive="#2BD97C"
                  emissiveIntensity={1.6}
                />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};

/* --------------------------------------------------------------------------
   3D Printer Gantry printing "GOURISANKAR OP" layer by layer in Safety Orange
   -------------------------------------------------------------------------- */
const PrinterGantryAndName: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const carriageRef = useRef<THREE.Group>(null);
  const xBeamRef = useRef<THREE.Group>(null);
  const printProgressRef = useRef(0.35);

  // Offscreen canvas texture showing layered orange FDM extrusion of "GOURISANKAR OP"
  const { canvas, texture } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 128;
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return { canvas: c, texture: tex };
  }, []);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    // Loop print progress smoothly from 52% to 100% so the printed name is visible immediately
    const cycle = reducedMotion ? 1 : 0.52 + ((t * 0.08) % 0.48);
    printProgressRef.current = cycle;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Subtle PEI sheet background
      ctx.fillStyle = '#11151B';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Faint grid on plate
      ctx.strokeStyle = 'rgba(232,234,237,0.06)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= canvas.width; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Layer-by-layer clip from bottom up
      const revealHeight = Math.max(8, Math.floor(canvas.height * cycle));
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, canvas.height - revealHeight, canvas.width, revealHeight);
      ctx.clip();

      // Glowing orange extruded name
      ctx.font = '700 44px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = '#FF6B1A';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#FF6B1A';
      ctx.fillText('GOURISANKAR OP', canvas.width / 2, canvas.height / 2 + 2);

      // Horizontal FDM layer lines
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(11, 13, 16, 0.35)';
      for (let y = 0; y < canvas.height; y += 4) {
        ctx.fillRect(0, y, canvas.width, 1);
      }
      ctx.restore();

      // Active glowing scanline at current Z layer
      if (!reducedMotion) {
        const activeY = canvas.height - revealHeight;
        ctx.fillStyle = '#FFB085';
        ctx.fillRect(24, activeY, canvas.width - 48, 2);
      }

      texture.needsUpdate = true;
    }

    // Move gantry X carriage & Z height
    const nozzleX = reducedMotion ? 0.2 : Math.sin(t * 2.4) * 1.1;
    const gantryY = reducedMotion ? 0.55 : -0.1 + cycle * 0.95;

    if (xBeamRef.current) {
      xBeamRef.current.position.y = gantryY;
    }
    if (carriageRef.current) {
      carriageRef.current.position.x = nozzleX;
    }
  });

  return (
    <group position={[0.92, -0.45, -0.25]} scale={0.88}>
      {/* Build plate base */}
      <mesh position={[0, -0.55, 0]}>
        <boxGeometry args={[2.85, 0.08, 1.45]} />
        <meshStandardMaterial color="#1F2631" metalness={0.65} roughness={0.35} />
      </mesh>

      {/* Heated bed perimeter accent */}
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[2.72, 0.02, 1.32]} />
        <meshStandardMaterial color="#2D3644" />
      </mesh>

      {/* Layer-by-layer printed GOURISANKAR OP nameplate */}
      <mesh position={[0, -0.02, 0.16]} rotation={[-0.18, 0, 0]}>
        <planeGeometry args={[2.45, 0.62]} />
        <meshStandardMaterial
          map={texture}
          emissive="#FF6B1A"
          emissiveMap={texture}
          emissiveIntensity={0.85}
          roughness={0.35}
        />
      </mesh>

      {/* Left & Right Z extrusions */}
      <mesh position={[-1.36, 0.35, 0]}>
        <boxGeometry args={[0.1, 1.85, 0.1]} />
        <meshStandardMaterial color="#495464" metalness={0.75} roughness={0.3} />
      </mesh>
      <mesh position={[1.36, 0.35, 0]}>
        <boxGeometry args={[0.1, 1.85, 0.1]} />
        <meshStandardMaterial color="#495464" metalness={0.75} roughness={0.3} />
      </mesh>
      {/* Top crossbar */}
      <mesh position={[0, 1.25, 0]}>
        <boxGeometry args={[2.82, 0.1, 0.1]} />
        <meshStandardMaterial color="#495464" metalness={0.75} roughness={0.3} />
      </mesh>

      {/* Moving Z-gantry X rail + glowing hotend nozzle */}
      <group ref={xBeamRef} position={[0, 0.25, 0.08]}>
        <mesh>
          <boxGeometry args={[2.68, 0.08, 0.08]} />
          <meshStandardMaterial color="#6B7685" metalness={0.85} roughness={0.25} />
        </mesh>

        <group ref={carriageRef} position={[0, 0, 0.06]}>
          {/* Extruder shroud */}
          <mesh position={[0, 0.02, 0]}>
            <boxGeometry args={[0.26, 0.26, 0.2]} />
            <meshStandardMaterial color="#181D26" metalness={0.5} roughness={0.4} />
          </mesh>
          {/* Glowing brass/orange nozzle */}
          <mesh position={[0, -0.17, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.055, 0.14, 16]} />
            <meshStandardMaterial
              color="#FF6B1A"
              emissive="#FF6B1A"
              emissiveIntensity={2.2}
            />
          </mesh>
          <pointLight position={[0, -0.22, 0.1]} color="#FF6B1A" intensity={2.4} distance={2.2} />
        </group>
      </group>
    </group>
  );
};

/* --------------------------------------------------------------------------
   Main Exported Hero 3D Scene
   -------------------------------------------------------------------------- */
export const HeroScene3D: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const isLowPower = useLowPowerDevice();
  const isMobile = useIsMobile();
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (isLowPower) {
    return <HeroSceneFallback />;
  }

  return (
    <SceneErrorBoundary>
      <div
        className="relative h-full w-full overflow-hidden rounded-xl border border-[#232A35] bg-[#0E1116]"
        aria-label="Interactive 3D scene of a 3-DOF flexible-link robotic arm and an FDM gantry printing Gourisankar OP"
      >
        {/* Top-left CAD viewport HUD */}
        <div className="pointer-events-none absolute top-3 left-3 z-10 flex items-center gap-2 rounded border border-[#232A35] bg-[#0B0D10]/80 px-2.5 py-1 font-mono text-[10px] text-[#8F9AA8] backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B1A]" />
          <span>VIEWPORT // 3-DOF_ARM + FDM_GANTRY</span>
        </div>

        <div className="pointer-events-none absolute right-3 bottom-3 z-10 rounded border border-[#232A35] bg-[#0B0D10]/80 px-2.5 py-1 font-mono text-[10px] text-[#2CC5FF]">
          MOVE CURSOR TO ACTUATE ARM
        </div>

        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0.72, 5.45], fov: isMobile ? 54 : 38 }}
          gl={{ antialias: !isMobile, powerPreference: 'high-performance', alpha: true }}
        >
          <color attach="background" args={['#0E1116']} />
          <fog attach="fog" args={['#0E1116', 6.5, 13]} />
          <ambientLight intensity={0.85} />
          <directionalLight position={[3, 4, 4]} intensity={1.35} color="#E8EAED" />
          <directionalLight position={[-3, 2, -2]} intensity={0.7} color="#2CC5FF" />

          {/* Build-plate perspective grid */}
          <gridHelper args={[10, 24, '#FF6B1A', '#1E2530']} position={[0, -1.06, 0]} />

          <FlexibleArm3DOF
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
          />
          <PrinterGantryAndName reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
};

