"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(useGSAP, ScrollTrigger);

export function PortfolioMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    if (!root) return;
    const media = gsap.matchMedia();

    // O conteúdo já está visível no HTML; a animação apenas melhora a apresentação.
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const title = root.querySelector(".portfolio-intro h1");
      if (title) gsap.from(title, { y: 24, duration: 0.75, ease: "power3.out", clearProps: "transform" });
    });

    media.add("(min-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
      const intro = root.querySelector<HTMLElement>(".portfolio-intro");
      const gallery = root.querySelector<HTMLElement>(".portfolio-intro-gallery");
      const heading = root.querySelector<HTMLElement>(".portfolio-intro-heading");

      if (intro && gallery && heading) {
        // Fixação curta somente quando o conteúdo cabe confortavelmente na tela.
        const canPin = intro.offsetHeight <= window.innerHeight * 1.08;
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: intro,
            start: "top top",
            end: () => `+=${Math.min(window.innerHeight * 0.48, 440)}`,
            pin: canPin,
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });
        timeline.to(gallery, { y: -35, scale: 1.035 }, 0)
          .to(heading, { y: -20, opacity: 0.78 }, 0);
      }

      root.querySelectorAll<HTMLElement>(".portfolio-project").forEach((project, index) => {
        const frame = project.querySelector<HTMLElement>(".portfolio-shot");
        if (!frame) return;
        gsap.fromTo(frame,
          { y: 60, rotateX: 4, rotateZ: index % 2 === 0 ? -0.6 : 0.6, scale: 0.97 },
          {
            y: 0, rotateX: 0, rotateZ: 0, scale: 1, ease: "none",
            scrollTrigger: {
              trigger: project, start: "top 88%", end: "top 24%", scrub: 0.7,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      const radar = root.querySelector<HTMLElement>(".portfolio-radar-graphic");
      if (radar) gsap.fromTo(radar,
        { y: 24 },
        { y: -24, ease: "none", scrollTrigger: { trigger: radar, start: "top bottom", end: "bottom top", scrub: 0.6 } },
      );
    });

    return () => media.revert();
  }, { scope: rootRef });

  return <div className="portfolio-page" ref={rootRef}>{children}</div>;
}
