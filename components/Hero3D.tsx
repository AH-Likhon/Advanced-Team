"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { useEffect, useRef, useState, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

function LetterV() {
  const textRef = useRef<THREE.Mesh>(null);
  const [hoverOffset, setHoverOffset] = useState([0, 0]);

  // Gradient texture for V
  const gradientTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d")!;
    const gradient = ctx.createLinearGradient(0, 0, 128, 128);
    gradient.addColorStop(0, "#ff5f6d");
    gradient.addColorStop(0.5, "#ffc371");
    gradient.addColorStop(1, "#ff5f6d");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    return texture;
  }, []);

  // Mouse move effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 0.5;
      const y = -(e.clientY / window.innerHeight - 0.5) * 0.5;
      setHoverOffset([x, y]);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // GSAP scroll animations
  useEffect(() => {
    if (!textRef.current) return;

    // SCALE on scroll
    gsap.fromTo(
      textRef.current.scale,
      { x: 1, y: 1, z: 1 },
      {
        x: 3,
        y: 3,
        z: 3,
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    // ROTATION
    gsap.to(textRef.current.rotation, {
      y: Math.PI * 0.35,
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // DEPTH
    gsap.to(textRef.current.position, {
      z: -2,
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  // Update position on mouse hover every frame
  useFrame(() => {
    if (!textRef.current) return;
    textRef.current.position.x = hoverOffset[0];
    textRef.current.position.y = hoverOffset[1];
  });

  return (
    <Text
      ref={textRef}
      font="/fonts/Inter-Regular.woff"
      fontSize={1.5}
      letterSpacing={-0.05}
      anchorX="center"
      anchorY="middle"
      castShadow
      position={[0, 0, 0]} // center
    >
      V
      <meshStandardMaterial
        attach="material"
        map={gradientTexture}
        roughness={0.2}
        metalness={0.5}
      />
    </Text>
  );
}

export default function Hero3D() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
        background: "#000",
      }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} castShadow />

      <LetterV />
    </Canvas>
  );
}
