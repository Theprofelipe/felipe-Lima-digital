"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useHomeMotionPaused } from "./HomeMotion";
if (typeof window !== "undefined") gsap.registerPlugin(useGSAP, ScrollTrigger);

export function HomePortfolioBridge() {
  const root = useRef<HTMLElement>(null);
  const paused = useHomeMotionPaused();
  useGSAP(() => {
    if (paused) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 1000px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".work-bridge-stage", { scale: 0.98, y: 20 }, { scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 85%", end: "center center", scrub: true } });
    });
    return () => media.revert();
  }, { scope: root, dependencies: [paused], revertOnUpdate: true });
  return (
    <section className="work-bridge" ref={root} id="trabalhos-selecionados" aria-labelledby="work-bridge-title">
      <div className="container work-bridge-heading">
        <h2 id="work-bridge-title">Cada negócio.<br />Uma presença própria.</h2>
        <div><p>Conheça uma seleção de sites e soluções que dão forma ao nosso trabalho.</p><a href="/portfolio" className="work-bridge-link">Explorar o portfólio <span aria-hidden="true">↗</span></a></div>
      </div>
      <div className="container work-bridge-stage">
        <a href="/portfolio#aura-pilates" className="work-bridge-image" aria-label="Conhecer Aura Pilates no portfólio">
          <img src="/images/portfolio/aura-pilates-desktop.webp" srcSet="/images/portfolio/aura-pilates-desktop-640.webp 640w, /images/portfolio/aura-pilates-desktop-1080.webp 1080w, /images/portfolio/aura-pilates-desktop.webp 2160w" sizes="(max-width: 700px) 90vw, 1280px" alt="Captura real do site Aura Pilates" width="2160" height="1500" loading="lazy" decoding="async" />
          <span className="work-bridge-caption">Aura Pilates <span>Ver projeto ↗</span></span>
        </a>
      </div>
    </section>
  );
}
