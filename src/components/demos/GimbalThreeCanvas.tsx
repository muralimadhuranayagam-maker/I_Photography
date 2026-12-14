"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

function createCarbonTextures() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#18181b";
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 8) {
      for (let x = 0; x < size; x += 8) {
        const even = ((x + y) / 8) % 2 === 0;
        ctx.fillStyle = even ? "#27272c" : "#121215";
        ctx.fillRect(x, y, 7, 7);
        ctx.fillStyle = even ? "#323238" : "#1c1c20";
        ctx.fillRect(x + 1, y + 1, 3, 5);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}

function createKnurlTexture() {
  const w = 256;
  const h = 64;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#222226";
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 4) {
      ctx.fillStyle = x % 8 === 0 ? "#48484e" : "#111114";
      ctx.fillRect(x, 0, 2, h);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  return tex;
}

function createOledScreenTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#06080d";
    ctx.fillRect(0, 0, 256, 160);
    ctx.strokeStyle = "#a8813f";
    ctx.lineWidth = 3;
    ctx.strokeRect(8, 8, 240, 144);
    ctx.fillStyle = "#e9cf94";
    ctx.font = "bold 22px monospace";
    ctx.fillText("RS4 PRO · PF", 22, 46);
    ctx.fillStyle = "#4ade80";
    ctx.font = "16px monospace";
    ctx.fillText("BALANCED  100%", 22, 82);
    ctx.fillStyle = "#93c5fd";
    ctx.fillText("PAN 360° ACTIVE", 22, 114);
  }
  return new THREE.CanvasTexture(canvas);
}

interface GimbalRigProps {
  scrollProgress: number;
}

function GimbalRig({ scrollProgress }: GimbalRigProps) {
  const panGroupRef = useRef<THREE.Group>(null);
  const rollGroupRef = useRef<THREE.Group>(null);
  const tiltGroupRef = useRef<THREE.Group>(null);
  const rootRef = useRef<THREE.Group>(null);

  const textures = useMemo(() => {
    const carbon = createCarbonTextures();
    const knurl = createKnurlTexture();
    const oled = createOledScreenTexture();
    return { carbon, knurl, oled };
  }, []);

  const materials = useMemo(() => {
    const carbonMat = new THREE.MeshStandardMaterial({
      color: "#1b1b1f",
      map: textures.carbon,
      bumpMap: textures.carbon,
      bumpScale: 0.015,
      metalness: 0.55,
      roughness: 0.38,
    });
    const anodizedBlack = new THREE.MeshStandardMaterial({
      color: "#161619",
      metalness: 0.85,
      roughness: 0.28,
    });
    const cameraBody = new THREE.MeshStandardMaterial({
      color: "#1d1d21",
      metalness: 0.4,
      roughness: 0.52,
    });
    const knurlGrip = new THREE.MeshStandardMaterial({
      color: "#141417",
      bumpMap: textures.knurl,
      bumpScale: 0.03,
      metalness: 0.2,
      roughness: 0.72,
    });
    const goldMetal = new THREE.MeshStandardMaterial({
      color: "#cfa75c",
      metalness: 0.94,
      roughness: 0.22,
    });
    const redAccent = new THREE.MeshStandardMaterial({
      color: "#c82828",
      metalness: 0.6,
      roughness: 0.35,
    });
    const glassLens = new THREE.MeshPhysicalMaterial({
      color: "#1a2f4d",
      metalness: 0.08,
      roughness: 0.04,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      reflectivity: 1,
      ior: 1.54,
      iridescence: 0.9,
      iridescenceIOR: 1.35,
    });
    const oledMat = new THREE.MeshStandardMaterial({
      map: textures.oled,
      emissiveMap: textures.oled,
      emissive: new THREE.Color("#ffffff"),
      emissiveIntensity: 0.85,
      roughness: 0.15,
    });

    return {
      carbonMat,
      anodizedBlack,
      cameraBody,
      knurlGrip,
      goldMetal,
      redAccent,
      glassLens,
      oledMat,
    };
  }, [textures]);

  useFrame((state, delta) => {
    const clamped = Math.max(0, Math.min(1, scrollProgress));
    // Starts rotated -135 deg (-2.35 rad) showing rear/side gimbal & rotates smoothly to 0 rad (dead-front lock!)
    // Clamp lock at scrollProgress >= 0.65 so once locked forward, it holds proudly toward the viewer
    const lockT = Math.min(1, clamped / 0.68);
    const easedLock = 1 - Math.pow(1 - lockT, 3);
    const targetPanY = THREE.MathUtils.lerp(-2.35, 0, easedLock);
    const targetRollZ = Math.sin(lockT * Math.PI) * 0.09;
    const targetTiltX = THREE.MathUtils.lerp(0.18, 0.02, easedLock);

    const pointerX = state.pointer.x * 0.08;
    const pointerY = state.pointer.y * 0.06;

    if (panGroupRef.current) {
      panGroupRef.current.rotation.y = THREE.MathUtils.damp(
        panGroupRef.current.rotation.y,
        targetPanY + pointerX,
        6,
        delta
      );
    }
    if (rollGroupRef.current) {
      rollGroupRef.current.rotation.z = THREE.MathUtils.damp(
        rollGroupRef.current.rotation.z,
        targetRollZ,
        6,
        delta
      );
    }
    if (tiltGroupRef.current) {
      tiltGroupRef.current.rotation.x = THREE.MathUtils.damp(
        tiltGroupRef.current.rotation.x,
        targetTiltX - pointerY,
        6,
        delta
      );
    }
    if (rootRef.current) {
      const targetScale = THREE.MathUtils.lerp(0.95, 1.08, easedLock);
      rootRef.current.scale.setScalar(
        THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 5, delta)
      );
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.32, 0]}>
      {/* STATIC LOWER HANDLE & FOLDING TRIPOD */}
      <group position={[0, -0.45, 0]}>
        {/* 3 Tripod Legs */}
        {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((angle, i) => (
          <group key={i} rotation={[0, angle, 0]}>
            <mesh
              position={[0.24, -0.42, 0]}
              rotation={[0, 0, 0.45]}
              material={materials.anodizedBlack}
              castShadow
            >
              <capsuleGeometry args={[0.042, 0.56, 8, 16]} />
            </mesh>
          </group>
        ))}

        {/* Ergonomic Handle Grip */}
        <mesh position={[0, -0.02, 0]} material={materials.knurlGrip} castShadow>
          <cylinderGeometry args={[0.105, 0.115, 0.72, 24]} />
        </mesh>

        {/* Handle Upper Collar + OLED Display Module */}
        <mesh position={[0, 0.36, 0]} material={materials.anodizedBlack} castShadow>
          <cylinderGeometry args={[0.125, 0.11, 0.2, 24]} />
        </mesh>
        {/* Front Trigger */}
        <mesh position={[0, 0.24, 0.115]} rotation={[0.2, 0, 0]} material={materials.goldMetal}>
          <boxGeometry args={[0.045, 0.09, 0.04]} />
        </mesh>
        {/* Rear OLED Status Display */}
        <mesh position={[0, 0.22, -0.112]} rotation={[0.15, Math.PI, 0]} material={materials.oledMat}>
          <planeGeometry args={[0.14, 0.095]} />
        </mesh>
        {/* Red Record Dot Button */}
        <mesh position={[0, 0.11, -0.115]} rotation={[Math.PI / 2, 0, 0]} material={materials.redAccent}>
          <cylinderGeometry args={[0.02, 0.02, 0.02, 16]} />
        </mesh>
      </group>

      {/* PAN MOTOR JOINT & ROTATING 3-AXIS GIMBAL ARM */}
      <group ref={panGroupRef} position={[0, 0.04, 0]}>
        {/* Pan Motor Drum */}
        <mesh material={materials.anodizedBlack} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.11, 32]} />
        </mesh>
        <mesh position={[0, 0.056, 0]} material={materials.goldMetal}>
          <torusGeometry args={[0.145, 0.008, 12, 32]} />
        </mesh>

        {/* ROLL AXIS ASSEMBLY */}
        <group ref={rollGroupRef}>
          {/* Angled Carbon-Fiber Lower Arm sweeping behind camera */}
          <mesh position={[0, 0.16, -0.3]} rotation={[0.92, 0, 0]} material={materials.carbonMat} castShadow>
            <boxGeometry args={[0.11, 0.66, 0.085]} />
          </mesh>
          <mesh position={[0, 0.56, -0.56]} material={materials.carbonMat} castShadow>
            <boxGeometry args={[0.11, 0.42, 0.085]} />
          </mesh>

          {/* Roll Motor Drum */}
          <mesh position={[0, 0.72, -0.52]} rotation={[Math.PI / 2, 0, 0]} material={materials.anodizedBlack} castShadow>
            <cylinderGeometry args={[0.15, 0.15, 0.13, 32]} />
          </mesh>
          <mesh position={[0, 0.72, -0.586]} material={materials.redAccent}>
            <torusGeometry args={[0.125, 0.008, 12, 32]} />
          </mesh>

          {/* Horizontal Roll-to-Tilt Arm */}
          <mesh position={[-0.36, 0.72, -0.44]} rotation={[0, 0.25, Math.PI / 2]} material={materials.carbonMat} castShadow>
            <boxGeometry args={[0.085, 0.78, 0.075]} />
          </mesh>

          {/* Side Tilt Arm & Tilt Motor */}
          <mesh position={[-0.72, 0.72, -0.15]} rotation={[Math.PI / 2, 0, 0]} material={materials.carbonMat} castShadow>
            <boxGeometry args={[0.085, 0.54, 0.085]} />
          </mesh>
          <mesh position={[-0.72, 0.72, 0.05]} rotation={[0, 0, Math.PI / 2]} material={materials.anodizedBlack} castShadow>
            <cylinderGeometry args={[0.14, 0.14, 0.12, 32]} />
          </mesh>
          <mesh position={[-0.782, 0.72, 0.05]} rotation={[0, Math.PI / 2, 0]} material={materials.goldMetal}>
            <torusGeometry args={[0.12, 0.008, 12, 32]} />
          </mesh>

          {/* TILT-STABILIZED DSLR CAMERA HEAD */}
          <group ref={tiltGroupRef} position={[0, 0.72, 0.05]}>
            {/* Quick-Release L-Bracket & Gold Arca Plate */}
            <mesh position={[-0.35, -0.22, 0]} material={materials.anodizedBlack} castShadow>
              <boxGeometry args={[0.72, 0.05, 0.16]} />
            </mesh>
            <mesh position={[0, -0.18, 0]} material={materials.goldMetal}>
              <boxGeometry args={[0.38, 0.04, 0.24]} />
            </mesh>

            {/* Full-Frame DSLR Main Body */}
            <mesh position={[0, 0.04, -0.08]} material={materials.cameraBody} castShadow>
              <boxGeometry args={[0.68, 0.44, 0.34]} />
            </mesh>
            {/* Ergonomic Right-Hand Camera Grip */}
            <mesh position={[-0.29, 0.02, 0.06]} material={materials.knurlGrip} castShadow>
              <cylinderGeometry args={[0.095, 0.1, 0.42, 20]} />
            </mesh>
            {/* Shutter Button */}
            <mesh position={[-0.29, 0.24, 0.1]} material={materials.goldMetal}>
              <cylinderGeometry args={[0.032, 0.032, 0.03, 16]} />
            </mesh>
            {/* Mode Dial */}
            <mesh position={[0.2, 0.28, -0.08]} material={materials.anodizedBlack}>
              <cylinderGeometry args={[0.065, 0.065, 0.045, 24]} />
            </mesh>
            {/* EVF / Prism Housing */}
            <mesh position={[0.02, 0.32, -0.08]} material={materials.cameraBody} castShadow>
              <boxGeometry args={[0.26, 0.15, 0.3]} />
            </mesh>
            {/* Rear Articulated LCD Screen */}
            <mesh position={[0.02, 0.02, -0.255]} rotation={[0, Math.PI, 0]} material={materials.oledMat}>
              <planeGeometry args={[0.42, 0.27]} />
            </mesh>

            {/* PRO CINEMA PRIME LENS ASSEMBLY */}
            <group position={[0.03, 0.02, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
              {/* Lens Mount & Gold Cinema Ring */}
              <mesh position={[0, 0.08, 0]} material={materials.anodizedBlack} castShadow>
                <cylinderGeometry args={[0.23, 0.23, 0.18, 36]} />
              </mesh>
              <mesh position={[0, 0.18, 0]} material={materials.goldMetal}>
                <cylinderGeometry args={[0.235, 0.235, 0.035, 36]} />
              </mesh>
              {/* Knurled Focus Ring */}
              <mesh position={[0, 0.3, 0]} material={materials.knurlGrip} castShadow>
                <cylinderGeometry args={[0.255, 0.25, 0.2, 36]} />
              </mesh>
              {/* Front Filter Ring */}
              <mesh position={[0, 0.44, 0]} material={materials.anodizedBlack} castShadow>
                <cylinderGeometry args={[0.27, 0.255, 0.1, 36]} />
              </mesh>
              {/* Inner Optical Baffle */}
              <mesh position={[0, 0.45, 0]} material={materials.knurlGrip}>
                <cylinderGeometry args={[0.23, 0.21, 0.08, 36]} />
              </mesh>
              {/* Multi-Coated Convex Optical Front Element */}
              <mesh position={[0, 0.44, 0]} scale={[1, 0.35, 1]} material={materials.glassLens}>
                <sphereGeometry args={[0.21, 32, 24]} />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

export function GimbalThreeCanvas({
  scrollProgress,
}: {
  scrollProgress: number;
}) {
  return (
    <Canvas
      dpr={[1, 2]}
      shadows
      camera={{ position: [0, 0.25, 3.25], fov: 36 }}
      gl={{
        alpha: true,
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.3,
      }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 4]} intensity={2.2} color="#fff4de" castShadow />
      <directionalLight position={[-4, 2, -3]} intensity={1.8} color="#a8813f" />
      <pointLight position={[0, 1.2, 2.8]} intensity={1.5} color="#dbeafe" />

      {/* Studio Softbox HDRI Reflections (No external CDN required) */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={3}
          color="#fff7e8"
          position={[0, 4, 2]}
          rotation={[Math.PI / 2.5, 0, 0]}
          scale={[6, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#e9cf94"
          position={[4, 1, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[4, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#bfdbfe"
          position={[-4, 1.5, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[4, 4, 1]}
        />
      </Environment>

      <GimbalRig scrollProgress={scrollProgress} />

      <ContactShadows
        position={[0, -1.25, 0]}
        opacity={0.55}
        scale={5}
        blur={2.4}
        far={2}
      />
    </Canvas>
  );
}
