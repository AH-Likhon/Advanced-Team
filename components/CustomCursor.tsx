"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const createSmoke = (x: number, y: number) => {
      const smoke = document.createElement("div");
      if (!containerRef.current) return;

      // Random size for smoke
      const size = 50 + Math.random() * 100;

      smoke.style.position = "absolute";
      smoke.style.left = `${x - size / 2}px`;
      smoke.style.top = `${y - size / 2}px`;
      smoke.style.width = `${size}px`;
      smoke.style.height = `${size}px`;
      smoke.style.background =
        "radial-gradient(circle, #FFC47111 0%, #FF5F6C1B 80%)";
      // smoke.style.background =
      //   "radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 80%)";
      smoke.style.borderRadius = "50%";
      smoke.style.pointerEvents = "none";
      smoke.style.mixBlendMode = "screen";
      smoke.style.opacity = "0.5";
      smoke.style.filter = `blur(${20 + Math.random() * 30}px)`;

      containerRef.current.appendChild(smoke);

      // Animate smoke
      gsap.to(smoke, {
        x: Math.random() * 200 - 100,
        y: Math.random() * 200 - 100,
        opacity: 0,
        scale: 2 + Math.random(),
        duration: 2 + Math.random() * 2,
        ease: "power1.out",
        onComplete: () => smoke.remove(),
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      createSmoke(e.clientX, e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9999,
      }}
    />
  );
}

// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";

// export default function CustomCursor() {
//   const cursor = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const move = (e: MouseEvent) => {
//       gsap.to(cursor.current, {
//         x: e.clientX,
//         y: e.clientY,
//         duration: 0.15,
//       });
//     };

//     window.addEventListener("mousemove", move);
//     return () => window.removeEventListener("mousemove", move);
//   }, []);

//   return (
//     <div
//       ref={cursor}
//       style={{
//         width: 20,
//         height: 20,
//         borderRadius: "50%",
//         background: "#ff0055",
//         position: "fixed",
//         pointerEvents: "none",
//         transform: "translate(-50%, -50%)",
//         zIndex: 9999,
//       }}
//     />
//   );
// }

// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";

// export default function CustomCursor() {
//   const cursor = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const move = (e: MouseEvent) => {
//       gsap.to(cursor.current, {
//         x: e.clientX,
//         y: e.clientY,
//         duration: 0.15,
//         ease: "power3.out",
//       });
//     };

//     window.addEventListener("mousemove", move);
//     return () => window.removeEventListener("mousemove", move);
//   }, []);

//   return (
//     <div
//       ref={cursor}
//       style={{
//         width: 30,
//         height: 30,
//         borderRadius: "50%",
//         background:
//           "radial-gradient(circle, rgba(255,0,85,0.6) 0%, rgba(255,0,85,0) 70%)",
//         boxShadow:
//           "0 0 20px rgba(255,0,85,0.7), 0 0 40px rgba(255,0,85,0.5), 0 0 60px rgba(255,0,85,0.3)",
//         position: "fixed",
//         pointerEvents: "none",
//         transform: "translate(-50%, -50%)",
//         zIndex: 9999,
//         mixBlendMode: "screen",
//       }}
//     />
//   );
// }

// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";

// export default function CustomCursor() {
//   const cursor = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     // 1. Function to animate the cursor on mouse movement
//     const move = (e: MouseEvent) => {
//       // Use GSAP to animate to the new mouse position (e.clientX, e.clientY)
//       gsap.to(cursor.current, {
//         x: e.clientX,
//         y: e.clientY,
//         // The duration creates the lag/trail effect
//         duration: 0.2, // Slightly increased for a more visible trail
//         ease: "power3.out", // Smooth easing for natural movement
//       });
//     };

//     // 2. Attach and cleanup event listener
//     window.addEventListener("mousemove", move);
//     return () => window.removeEventListener("mousemove", move);
//   }, []);

//   return (
//     <div
//       ref={cursor}
//       style={{
//         // Cursor size and shape
//         width: 30, // Adjust size here. Image suggests a slightly larger cursor.
//         height: 30,
//         borderRadius: "50%",

//         // Positioning and DOM settings
//         position: "fixed",
//         pointerEvents: "none", // Critical: prevents the cursor from blocking clicks
//         transform: "translate(-50%, -50%)", // Centers the cursor element
//         zIndex: 9999, // Ensures it's on top of other content

//         // The Glow Effect:
//         // Adjust the color (e.g., from #ff0055 to a blue/purple glow if needed)
//         // Adjust opacity (0.6, 0.7, etc.) to control intensity
//         background:
//           "radial-gradient(circle, rgba(255,0,85,0.6) 0%, rgba(255,0,85,0) 70%)",
//         boxShadow:
//           "0 0 20px rgba(255,0,85,0.7), 0 0 40px rgba(255,0,85,0.5), 0 0 60px rgba(255,0,85,0.3)",

//         // Interaction with background (blending)
//         mixBlendMode: "screen", // Or 'lighten' or 'color-dodge' for different effects
//       }}
//     />
//   );
// }

// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";

// export default function CustomCursor() {
//   const containerRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const colors = [
//       "rgba(255, 95, 109, 0.2)",
//       "rgba(255, 195, 113, 0.2)",
//       "rgba(0, 255, 255, 0.15)",
//       "rgba(155, 89, 182, 0.15)",
//       "rgba(52, 152, 219, 0.15)",
//     ];

//     const createSmoke = (x: number, y: number) => {
//       if (!containerRef.current) return;

//       const smoke = document.createElement("div");

//       const size = 50 + Math.random() * 150; // random size

//       smoke.style.position = "absolute";
//       smoke.style.left = `${x - size / 2}px`;
//       smoke.style.top = `${y - size / 2}px`;
//       smoke.style.width = `${size}px`;
//       smoke.style.height = `${size}px`;
//       smoke.style.borderRadius = "50%";
//       smoke.style.pointerEvents = "none";
//       smoke.style.mixBlendMode = "screen";

//       // Random color
//       const color = colors[Math.floor(Math.random() * colors.length)];
//       smoke.style.background = `radial-gradient(circle, ${color} 0%, rgba(0,0,0,0) 80%)`;

//       // Random blur
//       smoke.style.filter = `blur(${20 + Math.random() * 40}px)`;
//       smoke.style.opacity = `${0.2 + Math.random() * 0.3}`;

//       containerRef.current.appendChild(smoke);

//       // Animate smoke
//       gsap.to(smoke, {
//         x: Math.random() * 300 - 150, // random horizontal drift
//         y: Math.random() * 300 - 150, // random vertical drift
//         scale: 2 + Math.random() * 2,
//         opacity: 0,
//         duration: 3 + Math.random() * 2,
//         ease: "power1.out",
//         onComplete: () => smoke.remove(),
//       });
//     };

//     const handleMouseMove = (e: MouseEvent) => {
//       createSmoke(e.clientX, e.clientY);
//       // Optional: create multiple puffs per move for thicker smoke
//       createSmoke(e.clientX + 30, e.clientY + 20);
//       createSmoke(e.clientX - 20, e.clientY - 30);
//     };

//     window.addEventListener("mousemove", handleMouseMove);
//     return () => window.removeEventListener("mousemove", handleMouseMove);
//   }, []);

//   return (
//     <div
//       ref={containerRef}
//       style={{
//         position: "fixed",
//         inset: 0,
//         pointerEvents: "none",
//         zIndex: 9999,
//       }}
//     />
//   );
// }

// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";

// export default function CustomCursor() {
//   const containerRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     // Colors for the smoke clouds
//     const colors = [
//       "rgba(255, 95, 109, 0.2)", // pinkish
//       "rgba(255, 195, 113, 0.2)", // orange
//       "rgba(52, 152, 219, 0.15)", // blue
//       "rgba(46, 204, 113, 0.15)", // green
//       "rgba(255, 95, 109, 0.15)", // repeated pink
//     ];

//     const createSmoke = (x: number, y: number) => {
//       if (!containerRef.current) return;

//       const smoke = document.createElement("div");

//       // Random size for more natural scattered effect
//       const size = 80 + Math.random() * 200;

//       smoke.style.position = "absolute";
//       smoke.style.left = `${x - size / 2}px`;
//       smoke.style.top = `${y - size / 2}px`;
//       smoke.style.width = `${size}px`;
//       smoke.style.height = `${size}px`;
//       smoke.style.borderRadius = "50%";
//       smoke.style.pointerEvents = "none";
//       smoke.style.mixBlendMode = "screen";

//       // Random color
//       const color = colors[Math.floor(Math.random() * colors.length)];
//       smoke.style.background = `radial-gradient(circle, ${color} 0%, rgba(0,0,0,0) 80%)`;

//       // Random blur to make it look soft
//       smoke.style.filter = `blur(${30 + Math.random() * 50}px)`;

//       // Initial opacity
//       smoke.style.opacity = `${0.15 + Math.random() * 0.2}`;

//       containerRef.current.appendChild(smoke);

//       // Animate smoke like drifting clouds
//       gsap.to(smoke, {
//         x: Math.random() * 400 - 200, // horizontal drift
//         y: Math.random() * 400 - 200, // vertical drift
//         scale: 2 + Math.random() * 2,
//         opacity: 0,
//         rotation: Math.random() * 360,
//         duration: 4 + Math.random() * 3,
//         ease: "power1.out",
//         onComplete: () => smoke.remove(),
//       });
//     };

//     const handleMouseMove = (e: MouseEvent) => {
//       // Generate multiple smoke puffs per mouse move
//       createSmoke(e.clientX, e.clientY);
//       createSmoke(e.clientX + 50, e.clientY + 30);
//       createSmoke(e.clientX - 40, e.clientY - 50);
//     };

//     window.addEventListener("mousemove", handleMouseMove);
//     return () => window.removeEventListener("mousemove", handleMouseMove);
//   }, []);

//   return (
//     <div
//       ref={containerRef}
//       style={{
//         position: "fixed",
//         inset: 0,
//         pointerEvents: "none",
//         zIndex: 9999,
//       }}
//     />
//   );
// }

// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";

// // Define multiple colors for the layered gradient background
// const NEBULA_COLORS = [
//   { hex: "#ff5f6d", rgba: "rgba(255, 95, 109, 0.4)" }, // Red-Pink
//   { hex: "#6dd5ed", rgba: "rgba(109, 213, 237, 0.4)" }, // Blue-Cyan
//   { hex: "#ffc371", rgba: "rgba(255, 195, 113, 0.4)" }, // Yellow-Orange
// ];

// export default function CustomCursor() {
//   const nebulaRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const nebula = nebulaRef.current;
//     if (!nebula) return;

//     const move = (e: MouseEvent) => {
//       // Use GSAP to animate the single element's position
//       // This creates the smooth, lagging "follow" effect.
//       gsap.to(nebula, {
//         x: e.clientX,
//         y: e.clientY,
//         duration: 0.35, // Increased duration for a noticeable, smooth lag/trail
//         ease: "power3.out", // Makes the movement feel natural
//       });
//     };

//     // Attach the mouse move listener to the window
//     window.addEventListener("mousemove", move);
//     return () => window.removeEventListener("mousemove", move);
//   }, []);

//   return (
//     <div
//       ref={nebulaRef}
//       style={{
//         // --- Core Follower Setup ---
//         position: "fixed",
//         pointerEvents: "none", // Essential: allows interaction with elements beneath the follower
//         zIndex: 9999,
//         willChange: "transform",

//         // --- Size and Shape (Tweak for thinness) ---
//         width: 250, // Base size (Tweak this to control the "thinness")
//         height: 250,
//         borderRadius: "50%",
//         transform: "translate(-50%, -50%)", // Centers the div on the cursor's coordinates

//         // --- Multi-Color Nebula Style ---
//         // Stack multiple radial gradients to create the blended multi-color effect
//         background: `
//           radial-gradient(circle at 20% 75%, ${NEBULA_COLORS[0].rgba} 0%, transparent 60%),
//           radial-gradient(circle at 80% 25%, ${NEBULA_COLORS[1].rgba} 0%, transparent 60%),
//           radial-gradient(circle at 50% 50%, ${NEBULA_COLORS[2].rgba} 0%, transparent 80%)
//         `,

//         // Heavy blurring is what makes it look like smoke/cloud
//         filter: "blur(40px) contrast(1.5)",

//         // Blending mode to make it interact with the background colors
//         mixBlendMode: "screen",
//       }}
//     />
//   );
// }

// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";

// // --- START: Using your ORIGINAL Color Definitions ---
// // The original colors were slightly less opaque (0.4), which can sometimes blend better.
// const NEBULA_COLORS = [
//   { hex: "#ff5f6d", rgba: "rgba(255, 95, 109, 0.4)" }, // Red-Pink
//   { hex: "#6dd5ed", rgba: "rgba(109, 213, 237, 0.4)" }, // Blue-Cyan
//   { hex: "#ffc371", rgba: "rgba(255, 195, 113, 0.4)" }, // Yellow-Orange
// ];
// // --- END: Using your ORIGINAL Color Definitions ---

// export default function CustomCursor() {
//   const nebulaRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const nebula = nebulaRef.current;
//     if (!nebula) return;

//     const move = (e: MouseEvent) => {
//       gsap.to(nebula, {
//         x: e.clientX,
//         y: e.clientY,
//         duration: 0.35, // Using original duration for smoothness
//         ease: "power3.out",
//       });
//     };

//     window.addEventListener("mousemove", move);
//     return () => window.removeEventListener("mousemove", move);
//   }, []);

//   return (
//     <div
//       ref={nebulaRef}
//       style={{
//         // --- Core Follower Setup ---
//         position: "fixed",
//         pointerEvents: "none",
//         zIndex: 9999,
//         willChange: "transform",

//         // --- Size and Shape (Slightly larger than original, smaller than previous attempt) ---
//         width: 275, // Moderate size increase
//         height: 275,
//         borderRadius: "50%",
//         transform: "translate(-50%, -50%)",

//         // --- Multi-Color Nebula Style (Using original positions for structure) ---
//         background: `
//           radial-gradient(circle at 20% 75%, ${NEBULA_COLORS[0].rgba} 0%, transparent 60%),
//           radial-gradient(circle at 80% 25%, ${NEBULA_COLORS[1].rgba} 0%, transparent 60%),
//           radial-gradient(circle at 50% 50%, ${NEBULA_COLORS[2].rgba} 0%, transparent 80%)
//         `,

//         // --- The Crucial Smoky Filters (Increased from original) ---
//         // This is what makes it look like the image.
//         filter: "blur(50px) contrast(1.8)", // Slightly reduced from 60px/2 for visibility

//         // Blending mode to make it luminous against a dark background
//         mixBlendMode: "screen",

//         // --- VISIBILITY CHECK: Temporary transparent border to ensure element is there ---
//         // This helps debug if the element is rendered but invisible due to color/filter.
//         // You can remove this line once the effect is working.
//         // border: '1px solid transparent',
//       }}
//     />
//   );
// }

// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";

// export default function CustomCursor() {
//   const containerRef = useRef<HTMLDivElement>(null);

//   // Define an array of light colors (using your specified hex codes and light variations)
//   const smokeColors = [
//     "#ff5f6d", // Light Coral/Pink
//     "#ffc371", // Light Orange/Yellow
//     "#6dd5ed", // Light Sky Blue
//     "#4facfe", // Brighter Blue
//     "#56ab2f", // Light Green
//     "#a8ff78", // Brighter Lime Green
//     "#ffffff", // White/Neutral
//   ];

//   // Utility function to get a random color and convert it to a suitable RGBA for the gradient
//   const getRandomColorRgba = () => {
//     const hex = smokeColors[Math.floor(Math.random() * smokeColors.length)];
//     // Simple conversion from #RGB to RGBA with a fixed low alpha for the gradient center
//     const r = parseInt(hex.substring(1, 3), 16);
//     const g = parseInt(hex.substring(3, 5), 16);
//     const b = parseInt(hex.substring(5, 7), 16);
//     return `rgba(${r}, ${g}, ${b}, 0.3)`; // Higher alpha for a brighter cloud core
//   };

//   useEffect(() => {
//     // Throttle control: limit how fast particles are created
//     let lastEmitTime = 0;
//     const emitInterval = 40; // Emit a particle every 40ms for a dense cloud trail

//     const createCloudParticle = (x: number, y: number) => {
//       const particle = document.createElement("div");
//       if (!containerRef.current) return;

//       // --- Randomization for Cloud Properties ---
//       const initialSize = 100 + Math.random() * 150; // Very large initial size (100px to 250px)
//       const randomColorRgba = getRandomColorRgba();
//       const blurAmount = 40 + Math.random() * 60; // Heavy blur (40px to 100px)
//       const initialOpacity = 0.8 + Math.random() * 0.2; // High initial opacity (0.8 to 1.0)

//       // --- Apply Styles (Creating the scattered cloud look) ---
//       particle.style.position = "absolute";
//       particle.style.left = `${x - initialSize / 2}px`;
//       particle.style.top = `${y - initialSize / 2}px`;
//       particle.style.width = `${initialSize}px`;
//       particle.style.height = `${initialSize}px`;
//       particle.style.borderRadius = "50%";
//       particle.style.pointerEvents = "none";
//       particle.style.zIndex = "1"; // Slightly lower than the container zIndex if needed, but still high
//       particle.style.opacity = `${initialOpacity}`;

//       // Gradient for soft core, and box-shadow for scattered edge boundary
//       particle.style.background = `radial-gradient(circle, ${randomColorRgba} 0%, rgba(0,0,0,0) 70%)`;
//       particle.style.boxShadow = `0 0 ${
//         initialSize / 4
//       }px rgba(255, 255, 255, 0.5),
//                                  0 0 ${
//                                    initialSize / 8
//                                  }px rgba(0, 0, 0, 0.2) inset`; // Adds depth

//       // Heavy blurring is key for the cloud look
//       particle.style.filter = `blur(${blurAmount}px)`;
//       particle.style.mixBlendMode = "lighten"; // Use 'lighten' or 'screen' for bright effects
//       particle.style.transform = `translateZ(0)`; // Optimize GPU acceleration

//       containerRef.current.appendChild(particle);

//       // --- Animate Cloud Particle with GSAP ---
//       gsap.to(particle, {
//         // Random drift direction and distance (more scattered)
//         x: Math.random() * 600 - 300, // Drifts +/- 300px
//         y: Math.random() * 600 - 300, // Drifts +/- 300px
//         opacity: 0,
//         scale: 4 + Math.random() * 3, // Scales up to 4x to 7x its initial size
//         duration: 4 + Math.random() * 3, // Longer duration for the cloud to linger (4s to 7s)
//         ease: "power2.out", // Smoother easing
//         onComplete: () => particle.remove(), // Clean up
//       });
//     };

//     const handleMouseMove = (e: MouseEvent) => {
//       const currentTime = Date.now();
//       if (currentTime - lastEmitTime > emitInterval) {
//         // Emit a single, large particle at the cursor position
//         createCloudParticle(e.clientX, e.clientY);
//         lastEmitTime = currentTime;
//       }
//     };

//     window.addEventListener("mousemove", handleMouseMove);
//     return () => window.removeEventListener("mousemove", handleMouseMove);
//   }, []);

//   return (
//     <div
//       ref={containerRef}
//       style={{
//         position: "fixed",
//         inset: 0,
//         pointerEvents: "none",
//         zIndex: 9999, // Ensure it's on top
//         // Optional: Hide the default cursor completely
//         cursor: "none",
//       }}
//     />
//   );
// }
