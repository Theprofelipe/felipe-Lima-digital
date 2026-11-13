"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contactLinks } from "../data/site";
import { useHomeMotionPaused } from "./HomeMotion";

if (typeof window !== "undefined") gsap.registerPlugin(useGSAP, ScrollTrigger);
type DataConnection = EventTarget & { saveData?: boolean; effectiveType?: string };

export function EditorialHero() {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const paused = useHomeMotionPaused();

  useEffect(() => {
    const video = videoRef.current;
    const root = rootRef.current;
    if (!video || !root) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = matchMedia("(max-width: 700px)");
    const connection = (navigator as Navigator & { connection?: DataConnection }).connection;
    const bounds = root.getBoundingClientRect();
    let visible = bounds.bottom > 0 && bounds.top < window.innerHeight;
    let disposed = false;
    let source = video.getAttribute("src") ?? "";
    const allowed = () => !reduced.matches && !connection?.saveData && !/^(slow-2g|2g)$/.test(connection?.effectiveType ?? "");
    const sync = () => {
      if (disposed) return;
      if (!allowed()) {
        video.pause();
        root.dataset.videoReady = "false";
        if (source) { video.removeAttribute("src"); video.load(); source = ""; }
        return;
      }
      if (paused) {
        video.pause();
        root.dataset.videoReady = "false";
        return;
      }
      if (!visible || document.hidden) { video.pause(); return; }
      const next = mobile.matches ? "/media/transformation-mobile.mp4" : "/media/transformation-desktop.mp4";
      if (source !== next) {
        source = next;
        root.dataset.videoReady = "false";
        video.src = next;
        video.load();
      }
      video.play().catch(() => { /* The poster stays visible if autoplay is denied. */ });
    };
    const onPlaying = () => { root.dataset.videoReady = "true"; };
    const onError = () => { root.dataset.videoReady = "false"; };
    const observer = typeof IntersectionObserver === "undefined" ? null
      : new IntersectionObserver(([entry]) => { visible = entry.intersectionRatio >= 0.05; sync(); }, { threshold: 0.05 });
    video.addEventListener("playing", onPlaying);
    video.addEventListener("error", onError);
    reduced.addEventListener("change", sync);
    mobile.addEventListener("change", sync);
    connection?.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    observer?.observe(root);
    sync();
    return () => {
      disposed = true;
      observer?.disconnect();
      video.pause();
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("error", onError);
      reduced.removeEventListener("change", sync);
      mobile.removeEventListener("change", sync);
      connection?.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused]);

  useGSAP(() => {
    if (paused) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".cinema-heading-line", { y: 22, duration: 0.9, stagger: 0.08, ease: "power3.out", clearProps: "transform" });
    });
    media.add("(min-width: 1000px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.to(".cinema-media", { yPercent: 12, scale: 1.06, ease: "none", scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: 0.6 } });
    });
    return () => media.revert();
  }, { scope: rootRef, dependencies: [paused], revertOnUpdate: true });

  return (
    <section className="cinematic-hero" ref={rootRef} id="inicio" aria-labelledby="cinema-heading">
      <div className="cinema-media" aria-hidden="true">
        <picture>
          <source media="(max-width: 700px)" srcSet="/media/transformation-mobile-poster.webp" />
          <img src="/media/transformation-poster.webp" width="1600" height="900" alt="" fetchPriority="high" className="cinema-poster" />
        </picture>
        <video ref={videoRef} className="cinema-video" muted playsInline loop preload="none" tabIndex={-1} disablePictureInPicture />
      </div>
      <div className="cinema-shade" aria-hidden="true" />
      <div className="container cinema-content">
        <p className="cinema-intro">Tecnologia com direção. Design com propósito.</p>
        <h1 id="cinema-heading" aria-label="Sua próxima fase começa no digital."><span className="cinema-heading-line">Sua próxima fase</span><span className="cinema-heading-line">começa no digital.</span></h1>
        <p className="cinema-description">Sites, sistemas, automações e experiências digitais para transformar ideias em negócios.</p>
        <div className="cinema-actions">
          <a href={contactLinks.whatsapp} className="cinema-cta cinema-cta-primary" target="_blank" rel="noopener noreferrer" data-budget-wizard aria-haspopup="dialog">Solicitar orçamento <span aria-hidden="true">↗</span></a>
          <a href="/portfolio" className="cinema-cta cinema-cta-secondary">Conhecer nossos projetos <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="container cinema-footer">
        <a href="#trabalhos-selecionados" className="cinema-discover">Veja o que podemos construir <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
