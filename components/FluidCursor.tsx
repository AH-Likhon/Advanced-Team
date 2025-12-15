/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef } from "react";
import webglFluidEnhanced from "webgl-fluid-enhanced";

interface FluidModule {
  default?: {
    simulation: (canvas: HTMLCanvasElement, config: any) => any;
  };
  simulation?: (canvas: HTMLCanvasElement, config: any) => any;
}

export default function FluidCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const config = {
      SIM_RESOLUTION: 256,
      DYE_RESOLUTION: 1024,

      // 🌫️ SMOKE BEHAVIOR
      CURL: 300,
      PRESSURE: 0.2,
      PRESSURE_ITERATIONS: 30,

      DENSITY_DISSIPATION: 0.92, // slow fade = fog
      VELOCITY_DISSIPATION: 0.96,

      // 🎯 CURSOR EMISSION (CRITICAL)
      SPLAT_RADIUS: 0.45,
      SPLAT_FORCE: 1200,
      SPLAT_ON_MOVE: true,
      SPLAT_ON_CLICK: false,

      // 🎨 VISUALS
      SHADING: true,
      COLORFUL: true,
      TRANSPARENT: true,
      PAUSED: false,

      BLOOM: true,
      BLOOM_INTENSITY: 0.7,
      SUNRAYS: false,

      START_SPLATS: 0,

      COLOR_PALETTE: ["#ff5f6d", "#ffc371", "#00c6ff", "#00ff99"],
    };

    const fluid = webglFluidEnhanced as FluidModule;
    let sim: any;

    if (fluid.default?.simulation) {
      sim = fluid.default.simulation(canvas, config);
    } else if (fluid.simulation) {
      sim = fluid.simulation(canvas, config);
    } else {
      console.error("webgl-fluid-enhanced: simulation() not found");
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (sim?.destroy) sim.destroy();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,

        /* REQUIRED for pointer detection */
        pointerEvents: "auto",

        /* Hide native cursor */
        cursor: "none",
      }}
    />
  );
}
