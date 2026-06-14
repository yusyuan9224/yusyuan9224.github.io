"use client";

import { Canvas } from "@react-three/fiber";
import { Field } from "./Field";
import type { Center } from "@/lib/seed";

export function Scene({ centers }: { centers: Center[] }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 34], fov: 55, near: 0.1, far: 200 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor("#0b0913", 1)}
    >
      <Field centers={centers} />
    </Canvas>
  );
}
