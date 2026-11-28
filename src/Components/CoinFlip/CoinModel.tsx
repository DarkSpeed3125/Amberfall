
"use client";

import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

type CoinModelProps = {
  isFlipping: boolean;
  result: number | null;
  onFlipComplete: () => void;
};

function createStarGeometry() {
  const shape = new THREE.Shape();
  const points = 8;
  const outerRadius = 0.42;
  const innerRadius = 0.16;

  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }

  shape.closePath();
  return new THREE.ShapeGeometry(shape);
}

function createMoonGeometry() {
  const shape = new THREE.Shape();

  shape.moveTo(0.12, 0.48);
  shape.bezierCurveTo(-0.55, 0.55, -0.65, -0.45, 0.12, -0.48);
  shape.bezierCurveTo(-0.12, -0.22, -0.12, 0.22, 0.12, 0.48);

  return new THREE.ShapeGeometry(shape);
}

export default function CoinModel({
  isFlipping,
  result,
  onFlipComplete,
}: CoinModelProps) {
  const coinRef = useRef<THREE.Group>(null);
  const flipTime = useRef(0);
  const completed = useRef(false);
  const startRotation = useRef(0);

  const geometry = useMemo(() => {
    const geo = new THREE.CylinderGeometry(1, 1, 0.12, 64);
    geo.rotateX(Math.PI / 2);
    return geo;
  }, []);

  const edges = useMemo(
    () => new THREE.EdgesGeometry(geometry),
    [geometry]
  );

  const starGeometry = useMemo(() => createStarGeometry(), []);
  const moonGeometry = useMemo(() => createMoonGeometry(), []);

  const decorations = useMemo(() => {
    return Array.from({ length: 16 }, (_, i) => {
      const angle = (i / 16) * Math.PI * 2;

      return {
        x: Math.cos(angle) * 0.88,
        y: Math.sin(angle) * 0.88,
      };
    });
  }, []);

  useEffect(() => {
    if (isFlipping && coinRef.current) {
      flipTime.current = 0;
      completed.current = false;
      startRotation.current = coinRef.current.rotation.x;
    }
  }, [isFlipping]);

  useFrame((_, delta) => {
    if (!coinRef.current) return;

    if (isFlipping) {
      flipTime.current += delta;

      const progress = Math.min(flipTime.current / 2, 1);
      const rotations = Math.PI * 2 * 8;

      coinRef.current.rotation.x =
        startRotation.current + rotations * progress;

      coinRef.current.rotation.z =
        Math.sin(progress * Math.PI * 8) * 0.12;

      if (flipTime.current >= 2 && !completed.current) {
        completed.current = true;

        const targetRotation = result === 20 ? 0 : Math.PI;

        coinRef.current.rotation.x =
          startRotation.current + rotations + targetRotation;

        coinRef.current.rotation.z = 0;

        onFlipComplete();
      }
    } else {
      coinRef.current.rotation.z += delta * 0.15;
    }
  });

  return (
    <group ref={coinRef}>
      {/* Main coin body */}
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#38205c"
          metalness={0.95}
          roughness={0.2}
        />
      </mesh>

      {/* Gold outer edge */}
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#e7bd68" />
      </lineSegments>

      {/* HEADS — Fortune */}
      <group position={[0, 0, 0.063]}>
        {/* Face surface */}
        <mesh>
          <circleGeometry args={[0.94, 64]} />
          <meshStandardMaterial
            color="#512c7d"
            metalness={0.85}
            roughness={0.24}
          />
        </mesh>

        {/* Engraved rings */}
        <mesh>
          <ringGeometry args={[0.77, 0.79, 64]} />
          <meshBasicMaterial color="#e7bd68" />
        </mesh>

        <mesh>
          <ringGeometry args={[0.61, 0.625, 64]} />
          <meshBasicMaterial color="#b78aff" />
        </mesh>

        {/* Eight-pointed star */}
        <mesh
          geometry={starGeometry}
          position={[0, 0, 0.012]}
        >
          <meshStandardMaterial
            color="#ffe5a3"
            metalness={0.8}
            roughness={0.18}
            emissive="#b78aff"
            emissiveIntensity={0.25}
          />
        </mesh>

        {/* Decorative outer markings */}
        {decorations.map((point, i) => (
          <mesh
            key={`heads-${i}`}
            position={[point.x, point.y, 0.012]}
          >
            <circleGeometry args={[0.025, 12]} />
            <meshBasicMaterial color="#f5d68b" />
          </mesh>
        ))}

        <Text
          position={[0, -0.69, 0.014]}
          fontSize={0.12}
          color="#f5d68b"
          anchorX="center"
          anchorY="middle"
        >
          FORTUNA
        </Text>
      </group>

      {/* TAILS — Misfortune */}
      <group
        position={[0, 0, -0.063]}
        rotation={[0, Math.PI, 0]}
      >
        {/* Face surface */}
        <mesh>
          <circleGeometry args={[0.94, 64]} />
          <meshStandardMaterial
            color="#28153e"
            metalness={0.85}
            roughness={0.24}
          />
        </mesh>

        {/* Engraved rings */}
        <mesh>
          <ringGeometry args={[0.77, 0.79, 64]} />
          <meshBasicMaterial color="#e7bd68" />
        </mesh>

        <mesh>
          <ringGeometry args={[0.61, 0.625, 64]} />
          <meshBasicMaterial color="#b78aff" />
        </mesh>

        {/* Crescent moon */}
        <mesh
          geometry={moonGeometry}
          position={[0, 0, 0.012]}
        >
          <meshStandardMaterial
            color="#e7bd68"
            metalness={0.85}
            roughness={0.18}
          />
        </mesh>

        {/* Decorative outer markings */}
        {decorations.map((point, i) => (
          <mesh
            key={`tails-${i}`}
            position={[point.x, point.y, 0.012]}
          >
            <circleGeometry args={[0.025, 12]} />
            <meshBasicMaterial color="#f5d68b" />
          </mesh>
        ))}

        <Text
          position={[0, -0.69, 0.014]}
          fontSize={0.12}
          color="#f5d68b"
          anchorX="center"
          anchorY="middle"
        >
          FORTUNA
        </Text>
      </group>
    </group>
  );
}
