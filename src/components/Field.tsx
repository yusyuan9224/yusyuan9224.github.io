"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { vertexShader, fragmentShader } from "@/lib/shaders";
import { buildParticles, type Center } from "@/lib/seed";

export function Field({ centers }: { centers: Center[] }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const target = useRef(new THREE.Vector3(999, 999, 0));

  const { geometry, uniforms } = useMemo(() => {
    const p = buildParticles(centers, 80000);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p.positions, 3));
    g.setAttribute("aColor", new THREE.BufferAttribute(p.colors, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(p.seeds, 1));
    const u = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector3(999, 999, 0) },
      uSize: { value: 52 },
      uPixelRatio: {
        value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1,
      },
    };
    return { geometry: g, uniforms: u };
  }, [centers]);

  useFrame((state, delta) => {
    const mat = matRef.current;
    if (!mat) return;
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    const ext = 13;
    target.current.set(state.pointer.x * ext * state.viewport.aspect, state.pointer.y * ext, 0);
    (mat.uniforms.uMouse.value as THREE.Vector3).lerp(target.current, Math.min(1, delta * 4));
    if (pointsRef.current) pointsRef.current.rotation.z += delta * 0.012;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <shaderMaterial
        ref={matRef}
        args={[
          {
            uniforms,
            vertexShader,
            fragmentShader,
            transparent: true,
            depthWrite: false,
            depthTest: false,
            blending: THREE.AdditiveBlending,
          },
        ]}
      />
    </points>
  );
}
