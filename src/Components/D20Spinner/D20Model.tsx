
"use client";

import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

type D20ModelProps = {
  isRolling: boolean;
  onRollComplete: () => void;
};

export default function D20Model({
  isRolling,
  onRollComplete,
}: D20ModelProps) {
  const dieRef = useRef<THREE.Group>(null);
  const rollTime = useRef(0);
  const completed = useRef(false);

  const geometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1, 0).toNonIndexed();
    geo.computeVertexNormals();
    return geo;
  }, []);

  const edges = useMemo(
    () => new THREE.EdgesGeometry(geometry),
    [geometry]
  );

  const faces = useMemo(() => {
    const positions = geometry.getAttribute("position");
    const result: {
      number: number;
      position: THREE.Vector3;
      rotation: THREE.Euler;
    }[] = [];

    const front = new THREE.Vector3(0, 0, 1);

    for (let i = 0; i < positions.count; i += 3) {
      const a = new THREE.Vector3().fromBufferAttribute(positions, i);
      const b = new THREE.Vector3().fromBufferAttribute(positions, i + 1);
      const c = new THREE.Vector3().fromBufferAttribute(positions, i + 2);

      const center = new THREE.Vector3()
        .addVectors(a, b)
        .add(c)
        .divideScalar(3);

      const normal = new THREE.Vector3()
        .subVectors(b, a)
        .cross(new THREE.Vector3().subVectors(c, a))
        .normalize();

      if (normal.dot(center) < 0) {
        normal.negate();
      }

      const quaternion = new THREE.Quaternion().setFromUnitVectors(
        front,
        normal
      );

      result.push({
        number: result.length + 1,
        position: center.clone().addScaledVector(normal, 0.018),
        rotation: new THREE.Euler().setFromQuaternion(quaternion),
      });
    }

    return result;
  }, [geometry]);

  // Reset animation whenever a new roll begins.
  useEffect(() => {
    if (isRolling) {
      rollTime.current = 0;
      completed.current = false;
    }
  }, [isRolling]);

  // Idle rotation and rolling animation.
  useFrame((_, delta) => {
    if (!dieRef.current) return;

    if (isRolling) {
      rollTime.current += delta;

      dieRef.current.rotation.x += delta * 12;
      dieRef.current.rotation.y += delta * 15;
      dieRef.current.rotation.z += delta * 9;

      if (rollTime.current >= 2 && !completed.current) {
        completed.current = true;
        onRollComplete();
      }
    } else {
      dieRef.current.rotation.y += delta * 0.3;
      dieRef.current.rotation.x += delta * 0.12;
    }
  });

  return (
    <group ref={dieRef}>
      {/* Purple gemstone body */}
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#452477"
          metalness={0.65}
          roughness={0.23}
          flatShading
        />
      </mesh>

      {/* Gold edges */}
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#e7bd68" />
      </lineSegments>

      {/* Gold numbers */}
      {faces.map((face) => (
        <Text
          key={face.number}
          position={face.position}
          rotation={face.rotation}
          fontSize={0.19}
          color="#f5d68b"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.006}
          outlineColor="#321746"
        >
          {face.number}
        </Text>
      ))}
    </group>
  );
}
