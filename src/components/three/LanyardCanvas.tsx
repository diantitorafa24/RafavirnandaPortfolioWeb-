import { Component, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { LanyardCard3D } from './LanyardCard3D';
import { profileData } from '@/data/profileData';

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
 * Adjusts camera distance on smaller viewports so the card is never clipped.
 */
export function LanyardCanvas() {
  const [cameraZ, setCameraZ] = useState(8.5);
  const [fov, setFov] = useState(32);

  useEffect(() => {
    const updateCamera = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setCameraZ(10.8);
        setFov(36);
      } else if (width < 1024) {
        setCameraZ(9.6);
        setFov(34);
      } else {
        setCameraZ(8.4);
        setFov(32);
      }
    };

    updateCamera();
    window.addEventListener('resize', updateCamera);
    return () => window.removeEventListener('resize', updateCamera);
  }, []);

  return (
    <div className="relative w-full h-[430px] sm:h-[500px] lg:h-[580px] select-none touch-none">
      <WebGLErrorBoundary fallback={<LanyardFallbackCard />}>
        <Canvas
          camera={{ position: [0, 0.2, cameraZ], fov }}
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={1.35} />
          <directionalLight position={[4, 6, 5]} intensity={1.8} color="#F8FAFC" />
          <directionalLight position={[-4, -2, 3]} intensity={0.75} color="#60A5FA" />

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
