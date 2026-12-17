import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ProjectItem } from '../data/content';
import { useIsMobile, useLowPowerDevice, useReducedMotion } from '../hooks/useReducedMotion';

interface PreviewProps {
  shape: ProjectItem['shape'];
  accent: ProjectItem['accent'];
  exploded: boolean;
}

const ACCENT_HEX: Record<ProjectItem['accent'], string> = {
  orange: '#FF6B1A',
  green: '#2BD97C',
  cyan: '#2CC5FF',
};

const RotatingAssembly: React.FC<PreviewProps> = ({ shape, accent, exploded }) => {
  const groupRef = useRef<THREE.Group>(null);
  const partARef = useRef<THREE.Mesh>(null);
  const partBRef = useRef<THREE.Mesh>(null);
  const partCRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useReducedMotion();
  const color = ACCENT_HEX[accent];

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = t * 0.65;
      groupRef.current.rotation.x = Math.sin(t * 0.5) * 0.14;
    }

    const sep = exploded && !reducedMotion ? 0.42 : 0;
    if (partARef.current) {
      partARef.current.position.y = THREE.MathUtils.lerp(partARef.current.position.y, 0.3 + sep, 0.12);
    }
    if (partBRef.current) {
      partBRef.current.position.x = THREE.MathUtils.lerp(partBRef.current.position.x, sep * 0.85, 0.12);
    }
    if (partCRef.current) {
      partCRef.current.position.y = THREE.MathUtils.lerp(partCRef.current.position.y, -0.35 - sep, 0.12);
    }
  });

  return (
    <group ref={groupRef}>
      {shape === 'arm' && (
        <>
          <mesh ref={partCRef} position={[0, -0.35, 0]}>
            <cylinderGeometry args={[0.42, 0.48, 0.2, 18]} />
            <meshStandardMaterial color="#232A35" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh ref={partBRef} position={[0, 0, 0]}>
            <boxGeometry args={[0.24, 0.72, 0.2]} />
            <meshStandardMaterial color="#8F9AA8" metalness={0.75} roughness={0.25} />
          </mesh>
          <mesh ref={partARef} position={[0, 0.35, 0]}>
            <boxGeometry args={[0.16, 0.55, 0.12]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} />
          </mesh>
        </>
      )}

      {shape === 'bracket' && (
        <>
          <mesh ref={partCRef} position={[0, -0.35, 0]}>
            <boxGeometry args={[0.9, 0.14, 0.65]} />
            <meshStandardMaterial color="#232A35" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh ref={partBRef} position={[0, 0.05, 0]}>
            <torusGeometry args={[0.35, 0.09, 12, 24]} />
            <meshStandardMaterial color={color} roughness={0.4} />
          </mesh>
          <mesh ref={partARef} position={[0, 0.3, 0]}>
            <boxGeometry args={[0.45, 0.12, 0.45]} />
            <meshStandardMaterial color="#8F9AA8" wireframe />
          </mesh>
        </>
      )}

      {shape === 'joystick' && (
        <>
          <mesh ref={partCRef} position={[0, -0.35, 0]}>
            <cylinderGeometry args={[0.56, 0.62, 0.18, 20]} />
            <meshStandardMaterial color="#232A35" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh ref={partBRef} position={[0, 0, 0]}>
            <cylinderGeometry args={[0.1, 0.12, 0.65, 16]} />
            <meshStandardMaterial color="#9BA5B4" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh ref={partARef} position={[0, 0.34, 0]}>
            <sphereGeometry args={[0.26, 20, 20]} />
            <meshStandardMaterial color={color} roughness={0.35} />
          </mesh>
        </>
      )}

      {shape === 'braille' && (
        <>
          <mesh ref={partCRef} position={[0, -0.3, 0]}>
            <boxGeometry args={[1.05, 0.18, 0.65]} />
            <meshStandardMaterial color="#1C222B" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh ref={partBRef} position={[0, 0, 0]}>
            <boxGeometry args={[0.85, 0.18, 0.48]} />
            <meshStandardMaterial color="#2BD97C" wireframe />
          </mesh>
          <mesh ref={partARef} position={[0, 0.3, 0]}>
            <boxGeometry args={[0.7, 0.16, 0.38]} />
            <meshStandardMaterial color={color} roughness={0.35} />
          </mesh>
        </>
      )}

      {shape === 'stylus' && (
        <>
          <mesh ref={partCRef} position={[0, -0.32, 0]} rotation={[0, 0, Math.PI / 6]}>
            <coneGeometry args={[0.18, 0.42, 16]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
          </mesh>
          <mesh ref={partBRef} position={[0, 0, 0]} rotation={[0, 0, Math.PI / 6]}>
            <cylinderGeometry args={[0.13, 0.15, 0.78, 16]} />
            <meshStandardMaterial color="#232A35" metalness={0.65} roughness={0.3} />
          </mesh>
          <mesh ref={partARef} position={[0, 0.34, 0]} rotation={[0, 0, Math.PI / 6]}>
            <cylinderGeometry args={[0.1, 0.1, 0.25, 16]} />
            <meshStandardMaterial color="#2CC5FF" />
          </mesh>
        </>
      )}
    </group>
  );
};

export const ProjectCardPreview3D: React.FC<PreviewProps> = ({ shape, accent, exploded }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const isLowPower = useLowPowerDevice();
  const isMobile = useIsMobile();

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '120px' }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const color = ACCENT_HEX[accent];

  return (
    <div
      ref={containerRef}
      className="relative h-40 w-full overflow-hidden rounded-lg border border-[#232A35] bg-[#0B0D10]"
    >
      <div className="pointer-events-none absolute top-2 left-2.5 z-10 font-mono text-[10px] text-[#8F9AA8]">
        {exploded ? 'VIEW // EXPLODED_CAD' : 'VIEW // ISO_PREVIEW'}
      </div>

      {!isLowPower && !isMobile && inView ? (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.35, 2.35], fov: 38 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[2, 3, 2]} intensity={1.1} />
          <RotatingAssembly shape={shape} accent={accent} exploded={exploded} />
        </Canvas>
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <svg viewBox="0 0 140 90" className="h-24 w-36" fill="none">
            <rect
              x="28"
              y="18"
              width="84"
              height="54"
              rx="4"
              stroke={color}
              strokeOpacity="0.65"
              strokeDasharray="4 3"
            />
            <circle cx="70" cy="45" r="16" stroke="#E8EAED" strokeOpacity="0.5" />
            <circle cx="70" cy="45" r="4" fill={color} />
          </svg>
        </div>
      )}
    </div>
  );
};

