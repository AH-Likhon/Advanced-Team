"use client";

import { useEffect, useRef } from "react";
import gsap from "@/lib/gsap";

export default function Preloader({ onFinish }: { onFinish: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.to(ref.current, {
      y: "-100%",
      duration: 1.2,
      ease: "power3.inOut",
      delay: 0.6,
      onComplete: onFinish,
    });
  }, [onFinish]);

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        inset: 0,
        background: "#000",
        zIndex: 9999,
      }}
    />
  );
}
