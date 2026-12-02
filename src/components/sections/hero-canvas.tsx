"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Floating geometric core with emission rings                       */
/* ------------------------------------------------------------------ */
function FloatingCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const mesh = meshRef.current;
    const ring = ringRef.current;
    if (mesh) {
      mesh.rotation.x += 0.005;
      mesh.rotation.y += 0.009;
      mesh.rotation.z += 0.003;
      mesh.position.y = Math.sin(t * 0.8) * 0.3;
      mesh.scale.setScalar(1 + Math.sin(t * 1.2) * 0.03);
    }
    if (ring) {
      ring.rotation.z += 0.004;
      ring.position.y = Math.cos(t * 0.6) * 0.25;
      ring.scale.setScalar(1 + Math.sin(t * 1.5) * 0.05);
    }
  });

  return (
    <>
      <mesh ref={meshRef} castShadow>
        <icosahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#4c1d95"
          emissiveIntensity={0.6}
          flatShading
          roughness={0.35}
          metalness={0.7}
        />
      </mesh>
      <mesh ref={ringRef}>
        <ringGeometry args={[1.5, 1.8, 64]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Interactive particle network                                      */
/* ------------------------------------------------------------------ */
function ParticleNetwork() {
  const particlesRef = useRef<THREE.Points>(null);
  const mouse = useRef(new THREE.Vector2(0, 0));

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state) => {
    const points = particlesRef.current;
    if (!points) return;
    points.rotation.y += 0.0005;
    points.rotation.x += 0.0003;

    const positions = points.geometry.attributes.position.array as Float32Array;
    const time = state.clock.elapsedTime;
    const mx = mouse.current.x;
    const my = mouse.current.y;

    for (let i = 0; i < positions.length; i += 3) {
      positions[i] += Math.sin(time + i * 0.7) * 0.005;
      positions[i + 1] += Math.cos(time * 0.6 + i) * 0.005;
      const dx = mx * 6 - positions[i];
      const dy = my * 5 - positions[i + 1];
      positions[i] += dx * 0.002;
      positions[i + 1] += dy * 0.002;
    }
    points.geometry.attributes.position.needsUpdate = true;
  });

  const { positions, colors } = useMemo(() => {
    const count = 100;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const c1 = new THREE.Color(0x8b5cf6);
    const c2 = new THREE.Color(0xa78bfa);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7;
      const c = c1.clone().lerp(c2, Math.random());
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, []);

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={0.045}
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/*  Canvas container                                                  */
/* ------------------------------------------------------------------ */
export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState<boolean>(true);

  useEffect(() => {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl") || c.getContext("experimental-webgl");
    setWebglSupported(!!gl);
  }, []);

  if (!webglSupported) {
    return (
      <div className="w-full h-[520px] lg:h-[640px] rounded-2xl border border-white/10 bg-gradient-to-br from-accent-900/10 to-transparent flex items-center justify-center">
        <p className="text-sm text-slate-400 dark:text-slate-500">WebGL not supported — 3D preview disabled</p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-[520px] lg:h-[640px] rounded-2xl border border-white/10 bg-obsidian-900/40 dark:bg-transparent backdrop-blur-sm overflow-hidden shadow-2xl relative"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-accent-500/10 via-transparent to-transparent blur-3xl" />
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        className="absolute inset-0"
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 10, 7]} intensity={1.2} castShadow />
        <pointLight position={[-5, 0, 5]} intensity={1} color="#8b5cf6" />
        <pointLight position={[5, 0, -5]} intensity={0.8} color="#a78bfa" />
        <FloatingCore />
        <ParticleNetwork />
        <Html center className="pointer-events-none">
          <div className="flex flex-col items-center gap-1 text-white/60 font-mono text-xs tracking-[0.2em]">
            <span className="font-bold text-white text-sm tracking-widest">RQ</span>
            <span className="text-accent-400">DEVELOPER</span>
          </div>
        </Html>
      </Canvas>
    </div>
  );
}
