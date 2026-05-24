"use client";

import {
  Points,
  PointMaterial,
  type PointsInstancesProps,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useState, useRef, Suspense, useEffect } from "react";
import type { Points as PointsType } from "three";

// Mathematically robust star coordinates generator (100% free of NaN values)
function generateRandomStars(count: number, radius: number): Float32Array {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // Distribute uniformly inside a sphere using spherical coordinates
    const u = Math.random();
    const r = radius * Math.cbrt(u); // Cube root ensures uniform density
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    const x = r * Math.sin(phi) * Math.cos(theta);
    const y = r * Math.sin(phi) * Math.sin(theta);
    const z = r * Math.cos(phi);

    // Ensure absolutely no NaN or uninitialized values are written
    arr[i * 3] = isNaN(x) ? 0 : x;
    arr[i * 3 + 1] = isNaN(y) ? 0 : y;
    arr[i * 3 + 2] = isNaN(z) ? 0 : z;
  }
  return arr;
}

export const StarBackground = (props: PointsInstancesProps) => {
  const ref = useRef<PointsType | null>(null);
  const [sphere] = useState(() => generateRandomStars(1500, 1.2)); // Using a clean, highly optimized point count

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points
        ref={ref}
        stride={3}
        positions={sphere}
        frustumCulled
        {...props}
      >
        <PointMaterial
          transparent
          color="#fff"
          size={0.002}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

export const StarsCanvas = () => {
  const [mounted, setMounted] = useState(false);

  // Defer rendering until client mount to fully prevent Next.js SSR / hydration mismatches
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-full h-auto fixed inset-0 -z-10 bg-[#030014]"></div>;
  }

  return (
    <div className="w-full h-auto fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Suspense fallback={null}>
          <StarBackground />
        </Suspense>
      </Canvas>
    </div>
  );
};
