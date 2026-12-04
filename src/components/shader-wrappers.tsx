"use client";

import { useEffect, useState } from "react";
import { GrainGradient, Water } from "@paper-design/shaders-react";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function HeroGrainBackdrop() {
  const reduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <GrainGradient
        className="h-full w-full opacity-75"
        colorBack="#F5F2EB"
        colors={["#EAE4D7", "#E6D5C7", "#D9B39E", "#F5F2EB"]}
        softness={0.78}
        intensity={0.18}
        noise={0.22}
        shape="blob"
        speed={reduced ? 0 : 0.25}
        minPixelRatio={1}
        maxPixelCount={450000}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/45 to-background" />
    </div>
  );
}

export function CoastalWaterFrame({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border/80 bg-secondary shadow-sm">
      {/* Fallback / SEO accessible image underneath */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        loading="lazy"
      />
      {mounted && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <Water
            className="h-full w-full"
            image={src}
            fit="cover"
            colorBack="#F5F2EB"
            colorHighlight="#FFFDF9"
            highlights={0.16}
            caustic={0.18}
            waves={0.14}
            edges={0.12}
            layering={0.3}
            size={1.9}
            speed={reduced ? 0 : 0.35}
            minPixelRatio={1}
            maxPixelCount={450000}
          />
        </div>
      )}
    </div>
  );
}
