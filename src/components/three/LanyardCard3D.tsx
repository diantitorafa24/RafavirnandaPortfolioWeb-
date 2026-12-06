import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import {
  BallCollider,
  CuboidCollider,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
} from '@react-three/rapier';
import { createLanyardTextures } from './lanyardTexture';

const STRAP_SEGMENTS = 24;
const STRAP_HALF_WIDTH = 0.14;

/**
 * Evaluates a point along a 4-point Catmull-Rom spline without allocating vectors.
 */
function sampleCatmullRom(
  pts: [THREE.Vector3, THREE.Vector3, THREE.Vector3, THREE.Vector3],
  t: number,
  out: THREE.Vector3
) {
  const scaled = t * 3;
  const idx = Math.min(Math.floor(scaled), 2);
  const localT = scaled - idx;

  const p0 = pts[Math.max(idx - 1, 0)];
  const p1 = pts[idx];
  const p2 = pts[idx + 1];
  const p3 = pts[Math.min(idx + 2, 3)];

  const t2 = localT * localT;
  const t3 = t2 * localT;

  out.x =
    0.5 *
    (2 * p1.x +
      (-p0.x + p2.x) * localT +
      (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
      (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
  out.y =
    0.5 *
    (2 * p1.y +
      (-p0.y + p2.y) * localT +
      (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
      (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
  out.z =
    0.5 *
    (2 * p1.z +
      (-p0.z + p2.z) * localT +
      (2 * p0.z - 5 * p1.z + 4 * p2.z - p3.z) * t2 +
      (-p0.z + 3 * p1.z - 3 * p2.z + p3.z) * t3);
}

/**
 * Interactive 3D ID Card suspended by a physics-simulated lanyard strap.
 * Supports pointer drag, throw, and natural pendulum swing.
 */
export function LanyardCard3D() {
  const fixedRef = useRef<RapierRigidBody>(null);
  const j1Ref = useRef<RapierRigidBody>(null);
  const j2Ref = useRef<RapierRigidBody>(null);
  const j3Ref = useRef<RapierRigidBody>(null);
  const cardRef = useRef<RapierRigidBody>(null);

  const strapGeoRef = useRef<THREE.BufferGeometry>(null);

  const [dragOffset, setDragOffset] = useState<THREE.Vector3 | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const vec = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => new THREE.Vector3(), []);

  const curvePoints = useMemo<
    [THREE.Vector3, THREE.Vector3, THREE.Vector3, THREE.Vector3]
  >(
    () => [
      new THREE.Vector3(0, 4.1, 0),
      new THREE.Vector3(0, 3.0, 0),
      new THREE.Vector3(0, 1.9, 0),
      new THREE.Vector3(0, 0.9, 0),
    ],
    []
  );
  const samplePoint = useMemo(() => new THREE.Vector3(), []);

  const { frontTexture, backTexture, strapTexture } = useMemo(() => createLanyardTextures(), []);

  useEffect(() => {
    return () => {
      frontTexture.dispose();
      backTexture.dispose();
      strapTexture.dispose();
    };
  }, [frontTexture, backTexture, strapTexture]);

  // Initialize flat ribbon geometry for the lanyard strap
  const { positions, uvs, indices } = useMemo(() => {
    const pos = new Float32Array((STRAP_SEGMENTS + 1) * 2 * 3);
    const uv = new Float32Array((STRAP_SEGMENTS + 1) * 2 * 2);
    const idx: number[] = [];

    for (let i = 0; i <= STRAP_SEGMENTS; i++) {
      const v = i / STRAP_SEGMENTS;
      uv[i * 4] = 0;
      uv[i * 4 + 1] = v;
      uv[i * 4 + 2] = 1;
      uv[i * 4 + 3] = v;

      if (i < STRAP_SEGMENTS) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        idx.push(a, b, c, b, d, c);
      }
    }

    return { positions: pos, uvs: uv, indices: idx };
  }, []);

  useEffect(() => {
    document.body.style.cursor = dragOffset ? 'grabbing' : isHovered ? 'grab' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [dragOffset, isHovered]);

  useRopeJoint(fixedRef, j1Ref, [[0, 0, 0], [0, 0, 0], 1.0]);
  useRopeJoint(j1Ref, j2Ref, [[0, 0, 0], [0, 0, 0], 1.0]);
  useRopeJoint(j2Ref, j3Ref, [[0, 0, 0], [0, 0, 0], 1.0]);
  useSphericalJoint(j3Ref, cardRef, [[0, 0, 0], [0, 1.48, 0]]);

  useFrame((state) => {
    if (dragOffset && cardRef.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));

      [cardRef, j1Ref, j2Ref, j3Ref, fixedRef].forEach((ref) => ref.current?.wakeUp());
      cardRef.current.setNextKinematicTranslation({
        x: vec.x - dragOffset.x,
        y: vec.y - dragOffset.y,
        z: vec.z - dragOffset.z,
      });
    }

    if (
      fixedRef.current &&
      j1Ref.current &&
      j2Ref.current &&
      j3Ref.current &&
      cardRef.current &&
      strapGeoRef.current
    ) {
      const p0 = fixedRef.current.translation();
      const p1 = j1Ref.current.translation();
      const p2 = j2Ref.current.translation();
      const p3 = j3Ref.current.translation();

      curvePoints[0].set(p0.x, p0.y, p0.z);
      curvePoints[1].set(p1.x, p1.y, p1.z);
      curvePoints[2].set(p2.x, p2.y, p2.z);
      curvePoints[3].set(p3.x, p3.y, p3.z);

      const posAttr = strapGeoRef.current.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i <= STRAP_SEGMENTS; i++) {
        const t = i / STRAP_SEGMENTS;
        sampleCatmullRom(curvePoints, t, samplePoint);
        posAttr.setXYZ(i * 2, samplePoint.x - STRAP_HALF_WIDTH, samplePoint.y, samplePoint.z);
        posAttr.setXYZ(i * 2 + 1, samplePoint.x + STRAP_HALF_WIDTH, samplePoint.y, samplePoint.z);
      }
      posAttr.needsUpdate = true;
      strapGeoRef.current.computeVertexNormals();

      // Gentle rotational damping so the card settles facing forward
      const currentAng = cardRef.current.angvel();
      const currentRot = cardRef.current.rotation();
      ang.set(currentAng.x, currentAng.y, currentAng.z);
      rot.set(currentRot.x, currentRot.y, currentRot.z);
      cardRef.current.setAngvel(
        { x: ang.x, y: ang.y - rot.y * 0.22, z: ang.z },
        true
      );
    }
  });

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    const target = event.target as unknown as { setPointerCapture?: (id: number) => void };
    target.setPointerCapture?.(event.pointerId);

    if (cardRef.current) {
      const cardPos = cardRef.current.translation();
      setDragOffset(
        new THREE.Vector3().copy(event.point).sub(new THREE.Vector3(cardPos.x, cardPos.y, cardPos.z))
      );
    }
  };

  const handlePointerUp = (event: ThreeEvent<PointerEvent>) => {
    const target = event.target as unknown as { releasePointerCapture?: (id: number) => void };
    target.releasePointerCapture?.(event.pointerId);
    setDragOffset(null);
  };

  const segmentProps = {
    type: 'dynamic' as const,
    canSleep: true,
    angularDamping: 2.2,
    linearDamping: 2.2,
  };

  return (
    <>
      <group position={[0, 4.1, 0]}>
        <RigidBody ref={fixedRef} type="fixed" canSleep />
        <RigidBody ref={j1Ref} position={[0, -1.0, 0]} {...segmentProps}>
          <BallCollider args={[0.08]} />
        </RigidBody>
        <RigidBody ref={j2Ref} position={[0, -2.0, 0]} {...segmentProps}>
          <BallCollider args={[0.08]} />
        </RigidBody>
        <RigidBody ref={j3Ref} position={[0, -3.0, 0]} {...segmentProps}>
          <BallCollider args={[0.08]} />
        </RigidBody>

        <RigidBody
          ref={cardRef}
          position={[0, -4.48, 0]}
          type={dragOffset ? 'kinematicPosition' : 'dynamic'}
          canSleep
          angularDamping={2.4}
          linearDamping={2.0}
        >
          <CuboidCollider args={[0.9, 1.35, 0.04]} />

          <group
            onPointerOver={() => setIsHovered(true)}
            onPointerOut={() => setIsHovered(false)}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            {/* Metal clasp & ring connecting strap to card */}
            <mesh position={[0, 1.46, 0]}>
              <torusGeometry args={[0.11, 0.022, 12, 24]} />
              <meshStandardMaterial color="#94A3B8" metalness={0.85} roughness={0.25} />
            </mesh>
            <mesh position={[0, 1.34, 0]}>
              <boxGeometry args={[0.28, 0.12, 0.08]} />
              <meshStandardMaterial color="#64748B" metalness={0.8} roughness={0.3} />
            </mesh>

            {/* Card core frame */}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.8, 2.7, 0.045]} />
              <meshStandardMaterial color="#0F172A" roughness={0.5} metalness={0.2} />
            </mesh>

            {/* Front editorial face */}
            <mesh position={[0, 0, 0.025]}>
              <planeGeometry args={[1.76, 2.66]} />
              <meshPhysicalMaterial
                map={frontTexture}
                clearcoat={0.55}
                clearcoatRoughness={0.25}
                roughness={0.4}
                metalness={0.05}
              />
            </mesh>

            {/* Back face */}
            <mesh position={[0, 0, -0.025]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[1.76, 2.66]} />
              <meshPhysicalMaterial
                map={backTexture}
                clearcoat={0.4}
                clearcoatRoughness={0.3}
                roughness={0.45}
                metalness={0.1}
              />
            </mesh>
          </group>
        </RigidBody>
      </group>

      {/* Lanyard fabric strap mesh */}
      <mesh frustumCulled={false}>
        <bufferGeometry ref={strapGeoRef}>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-uv"
            count={uvs.length / 2}
            array={uvs}
            itemSize={2}
          />
          <bufferAttribute
            attach="index"
            count={indices.length}
            array={new Uint16Array(indices)}
            itemSize={1}
          />
        </bufferGeometry>
        <meshStandardMaterial
          map={strapTexture}
          side={THREE.DoubleSide}
          roughness={0.85}
          metalness={0.05}
        />
      </mesh>
    </>
  );
}
