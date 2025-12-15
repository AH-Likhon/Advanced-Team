"use client";

import { useEffect, useRef } from "react";
import gsap from "@/lib/gsap";

export default function Section({ title }: { title: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.from(ref.current, {
      opacity: 0,
      y: 120,
      duration: 1,
      scrollTrigger: {
        trigger: ref.current,
        start: "top 80%",
      },
    });
  }, []);

  return (
    <section>
      <div ref={ref}>
        <h1 style={{ fontSize: "clamp(3rem, 6vw, 6rem)" }}>{title}</h1>
      </div>
    </section>
  );
}
