"use client";

import { useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contactLinks } from "../data/site";
import { useHomeMotionPaused } from "./HomeMotion";

if (typeof window !== "undefined") gsap.registerPlugin(useGSAP, ScrollTrigger);

export function HomeExperience() {
  const [showDock, setShowDock] = useState(false);
  const paused = useHomeMotionPaused();

  useEffect(() => {
    const hero = document.querySelector(".cinematic-hero");
    const contact = document.querySelector("#contato");
    if (!hero || !contact || !("IntersectionObserver" in window)) return;
    let pastHero = false;
    let atContact = false;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.target === hero) pastHero = !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
        if (entry.target === contact) atContact = entry.isIntersecting;
      });
      setShowDock(pastHero && !atContact);
    });
    observer.observe(hero);
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  useGSAP(() => {
    const page = document.querySelector<HTMLElement>(".studio-home");
    if (!page || paused) return;
    const media = gsap.matchMedia();

    media.add("(min-width: 1100px) and (min-height: 820px) and (prefers-reduced-motion: no-preference)", () => {
      const panels = page.querySelectorAll<HTMLElement>(".home-overlap > section:first-child");
      const measure = () => {
        for (const panel of panels) {
          const height = panel.offsetHeight;
          // The bottom of the section reaches the viewport before it can hold.
          const fits = height <= window.innerHeight * 1.45;
          panel.toggleAttribute("data-overlap-ready", fits);
          if (fits) panel.style.setProperty("--overlap-height", `${height}px`);
        }
      };
      const observer = new ResizeObserver(measure);
      panels.forEach(panel => observer.observe(panel));
      window.addEventListener("resize", measure);
      measure();

      page.querySelectorAll(".solutions-heading, .projects-heading").forEach(heading => {
        gsap.from(heading, {
          y: 14, duration: 0.55, ease: "power2.out", clearProps: "transform",
          scrollTrigger: { trigger: heading, start: "top 92%", once: true },
        });
      });

      return () => {
        observer.disconnect();
        window.removeEventListener("resize", measure);
        panels.forEach(panel => {
          panel.removeAttribute("data-overlap-ready");
          panel.style.removeProperty("--overlap-height");
        });
      };
    });

    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const cleanups = Array.from(page.querySelectorAll<HTMLElement>("[data-home-tilt]")).map(stage => {
        const panel = stage.querySelector<HTMLElement>(":scope > .capability-orbit, :scope > .flowlead-feature-window, :scope > .project-browser");
        if (!panel) return () => {};
        let frame = 0;
        let clientX = 0;
        let clientY = 0;
        const update = () => {
          frame = 0;
          const rect = stage.getBoundingClientRect();
          const x = gsap.utils.clamp(-0.5, 0.5, (clientX - rect.left) / rect.width - 0.5);
          const y = gsap.utils.clamp(-0.5, 0.5, (clientY - rect.top) / rect.height - 0.5);
          panel.style.setProperty("--tilt-x", `${-y * 6}deg`);
          panel.style.setProperty("--tilt-y", `${x * 7}deg`);
        };
        const move = (event: PointerEvent) => {
          if (event.pointerType === "touch") return;
          clientX = event.clientX;
          clientY = event.clientY;
          if (!frame) frame = requestAnimationFrame(update);
        };
        const reset = () => {
          cancelAnimationFrame(frame);
          frame = 0;
          panel.style.removeProperty("--tilt-x");
          panel.style.removeProperty("--tilt-y");
        };
        stage.addEventListener("pointermove", move, { passive: true });
        stage.addEventListener("pointerleave", reset);
        stage.addEventListener("pointercancel", reset);
        document.addEventListener("visibilitychange", reset);
        return () => {
          stage.removeEventListener("pointermove", move);
          stage.removeEventListener("pointerleave", reset);
          stage.removeEventListener("pointercancel", reset);
          document.removeEventListener("visibilitychange", reset);
          reset();
        };
      });
      return () => cleanups.forEach(cleanup => cleanup());
    });

    const refresh = () => ScrollTrigger.refresh(true);
    page.addEventListener("toggle", refresh, true);
    return () => {
      page.removeEventListener("toggle", refresh, true);
      media.revert();
    };
  }, { dependencies: [paused], revertOnUpdate: true });

  return <nav className={`conversion-dock ${showDock ? "is-visible" : ""}`} inert={!showDock} aria-hidden={!showDock} aria-label="Iniciar um projeto">
    <a href={contactLinks.whatsapp} data-budget-wizard aria-haspopup="dialog" target="_blank" rel="noopener noreferrer">Solicitar orçamento <span aria-hidden="true">↗</span></a>
    <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
  </nav>;
}
