"use client";

/* eslint-disable @next/next/no-html-link-for-pages -- Links nativos evitam uma falha de prefetch do adaptador Vinext atual. */

import { useEffect, useRef, useState } from "react";
import { contactLinks, navigation } from "../data/site";
import { HomeMotionControl } from "./HomeMotion";

export function Brand() {
  return (
    <span className="brand" aria-label="Felipe Lima Digital">
      <span className="brand-mark" aria-hidden="true">FL</span>
      <span className="brand-copy">
        <strong>Felipe Lima</strong>
        <small>Digital</small>
      </span>
    </span>
  );
}

export function Navbar({ homeMotion = false }: { homeMotion?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    let lastScrolled = window.scrollY > 18;
    const updateScrollState = () => {
      frame = 0;
      const nextScrolled = window.scrollY > 18;
      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrollState);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const button = menuButtonRef.current;
        if (button?.getAttribute("aria-expanded") === "true") {
          setOpen(false);
          button.focus();
        }
      }
    };
    frame = window.requestAnimationFrame(updateScrollState);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className={homeMotion ? "nav-shell has-home-motion" : "nav-shell"}>
        <a href="/#inicio" className="brand-link" onClick={() => setOpen(false)}>
          <Brand />
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map((item) => (
            <a key={item.label} href={item.href}>{item.label}</a>
          ))}
        </nav>

        <a className="button button-small nav-cta" href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" data-budget-wizard aria-haspopup="dialog">
          Solicitar orçamento
        </a>

        {homeMotion && <HomeMotionControl />}
        <button
          ref={menuButtonRef}
          className={`menu-toggle ${open ? "is-open" : ""}`}
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav
        id="mobile-menu"
        className={`mobile-nav ${open ? "is-open" : ""}`}
        aria-label="Navegação mobile"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mobile-nav-inner">
          {navigation.map((item, index) => (
            <a key={item.label} href={item.href} onClick={() => setOpen(false)}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </a>
          ))}
          <a className="button" href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" data-budget-wizard aria-haspopup="dialog" onClick={() => setOpen(false)}>
            Solicitar orçamento
          </a>
        </div>
      </nav>
    <noscript><nav className="no-js-nav" aria-label="Navegação sem JavaScript">{navigation.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}</nav></noscript></header>
  );
}
