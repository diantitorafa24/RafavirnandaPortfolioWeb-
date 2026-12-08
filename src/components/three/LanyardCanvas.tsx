import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import { Canvas, useThree } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { LanyardCard3D } from './LanyardCard3D';
import { profileData } from '@/data/profileData';

function CameraRig({ z, fov }: { z: number; fov: number }) {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 0.35, z);
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }, [camera, z, fov]);

  return null;
}

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function LanyardFallbackCard() {
  return (
    <div className="w-60 sm:w-64 aspect-[2/3] rounded-2xl bg-[#F3EDE2] text-[#0F172A] border-2 border-[#0F172A] shadow-2xl p-5 flex flex-col justify-between mx-auto">
      <div className="flex items-center justify-between">
        <span className="px-2.5 py-1 rounded bg-[#0F172A] text-white font-mono text-[10px] font-semibold">
          {profileData.lanyard.badgeRole}
        </span>
        <span className="font-display font-bold text-sm">RV</span>
      </div>
      <div className="text-center space-y-2">
        <p className="font-lanyard text-4xl tracking-wider">{profileData.lanyard.heroWord}</p>
        <p className="font-display font-bold text-lg">{profileData.shortName}</p>
        <p className="font-mono text-[11px] text-slate-600">{profileData.fullName}</p>
      </div>
      <div className="bg-[#0F172A] text-white rounded-xl px-3 py-2.5 flex items-center justify-between">
        <span className="font-lanyard text-lg tracking-wide">PORTFOLIO</span>
        <span className="text-[10px] text-slate-300">{profileData.lanyard.footerMotto}</span>
      </div>
    </div>
  );
}

/**
 * Responsive Three.js + Rapier Physics canvas for the 3D Lanyard ID Card.
 * Uses ResizeObserver on the container so the card scales cleanly across all
 * screen sizes and browser zoom levels (e.g. 75%, 100%, 125%) without clipping.
 */
export function LanyardCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [cameraConfig, setCameraConfig] = useState({ z: 7.8, fov: 34 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateFromSize = (width: number, height: number) => {
      const aspect = width / Math.max(height, 1);
      // Ensure both horizontal & vertical framing fit comfortably at any zoom level
      if (width < 420 || aspect < 0.72) {
        setCameraConfig({ z: 9.8, fov: 36 });
      } else if (aspect < 0.95) {
        setCameraConfig({ z: 8.6, fov: 35 });
      } else {
        setCameraConfig({ z: 7.6, fov: 34 });
      }
    };

    updateFromSize(el.clientWidth, el.clientHeight);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        updateFromSize(entry.contentRect.width, entry.contentRect.height);
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[460px] sm:h-[540px] lg:h-[640px] select-none touch-none"
    >
      {/* Subtle spotlight behind the physical ID card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 m-auto w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-blue-500/10 blur-[90px]"
      />

      <WebGLErrorBoundary fallback={<LanyardFallbackCard />}>
        <Canvas
          camera={{ position: [0, 0.35, cameraConfig.z], fov: cameraConfig.fov }}
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true }}
        >
          <CameraRig z={cameraConfig.z} fov={cameraConfig.fov} />
          <ambientLight intensity={1.45} />
          <directionalLight position={[4, 6, 5]} intensity={1.9} color="#F8FAFC" />
          <directionalLight position={[-4, -2, 3]} intensity={0.85} color="#60A5FA" />

          <Suspense fallback={null}>
            <Physics gravity={[0, -32, 0]} timeStep={1 / 60}>
              <LanyardCard3D />
            </Physics>
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>

      <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500 whitespace-nowrap">
        Tarik &amp; ayunkan kartu ID
      </p>
    </div>
  );
}
