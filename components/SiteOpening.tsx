"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { openingFilm, type OpeningFilm } from "../data/opening";

type Connection = EventTarget & { saveData?: boolean; effectiveType?: string };

export function SiteOpening() {
  return openingFilm ? <OpeningPlayer film={openingFilm} /> : null;
}

export function OpeningPlayer({ film }: { film: OpeningFilm }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  const launch = useRef<((manual: boolean) => void) | null>(null);
  const finish = useRef<(() => void) | null>(null);
  const [fading, setFading] = useState(false);
  const close = useCallback(() => finish.current?.(), []);

  useEffect(() => {
    const player = video.current;
    const modal = dialog.current;
    if (!player || !modal || typeof modal.showModal !== "function") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 700px)");
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    const key = `fld-opening:${film.version}`;
    let timer = 0;
    let attempt = 0;
    let pending = false;
    let manual = false;
    let previousFocus: HTMLElement | null = null;
    let previousOverflow = "";

    const release = () => {
      attempt += 1;
      window.clearTimeout(timer);
      pending = false;
      player.pause();
      player.removeAttribute("src");
      player.load();
      if (modal.open) {
        modal.close();
        document.body.style.overflow = previousOverflow;
        previousFocus?.focus({ preventScroll: true });
      }
      setFading(false);
    };
    finish.current = release;
    const present = () => {
      if (!pending || document.hidden) { release(); return; }
      window.clearTimeout(timer);
      previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      previousOverflow = document.body.style.overflow;
      modal.showModal();
      document.body.style.overflow = "hidden";
      // Absolute upper bound includes slow/stalled playback.
      timer = window.setTimeout(release, 3200);
    };
    const start = (requested: boolean) => {
      release();
      const currentAttempt = attempt;
      manual = requested;
      pending = true;
      setFading(false);
      if (reduced.matches) {
        if (requested) present(); else release();
        return;
      }
      player.src = mobile.matches ? film.mobile : film.desktop;
      player.load();
      // The page stays usable while decoding. A slow automatic film is skipped.
      timer = window.setTimeout(release, requested ? 1800 : 650);
      player.play().catch(() => { if (currentAttempt === attempt) release(); });
    };
    launch.current = start;
    const onPlaying = () => { if (!modal.open) present(); };
    const onTime = () => {
      if (Number.isFinite(player.duration) && player.duration - player.currentTime < 0.45) setFading(true);
    };
    const onInteraction = () => { if (pending && !modal.open && !manual) release(); };
    const onVisibility = () => { if (document.hidden) release(); };
    player.addEventListener("playing", onPlaying);
    player.addEventListener("timeupdate", onTime);
    player.addEventListener("ended", release);
    player.addEventListener("error", release);
    reduced.addEventListener("change", release);
    connection?.addEventListener("change", release);
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("pointerdown", onInteraction, { passive: true });
    document.addEventListener("keydown", onInteraction);
    window.addEventListener("scroll", onInteraction, { passive: true });
    // Defer the attempt so React Strict Mode's setup/cleanup cycle does not
    // consume the first visit before the real player is mounted.
    const initialAttempt = window.setTimeout(() => {
      if (reduced.matches || connection?.saveData || /^(slow-2g|2g|3g)$/.test(connection?.effectiveType ?? "") || location.hash || window.scrollY >= 10 || document.hidden) return;
      let seen = true;
      try { seen = localStorage.getItem(key) === "seen"; if (!seen) localStorage.setItem(key, "seen"); } catch { /* Storage unavailable: avoid repeated autoplay. */ }
      if (!seen) start(false);
    }, 0);

    return () => {
      window.clearTimeout(initialAttempt);
      player.removeEventListener("playing", onPlaying);
      player.removeEventListener("timeupdate", onTime);
      player.removeEventListener("ended", release);
      player.removeEventListener("error", release);
      reduced.removeEventListener("change", release);
      connection?.removeEventListener("change", release);
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("pointerdown", onInteraction);
      document.removeEventListener("keydown", onInteraction);
      window.removeEventListener("scroll", onInteraction);
      release(); launch.current = null; finish.current = null;
    };
  }, [film]);

  return <>
    <div className="container film-replay-row"><button ref={replay} type="button" onClick={() => launch.current?.(true)}>Rever abertura <span aria-hidden="true">▷</span></button></div>
    <dialog ref={dialog} className={`opening-film ${fading ? "is-leaving" : ""}`} aria-label="Abertura Felipe Lima Digital" onCancel={event => { event.preventDefault(); close(); }}>
      <picture><source media="(max-width: 700px)" srcSet={film.mobilePoster} /><img src={film.poster} width="1920" height="1080" alt="Uma mão humana encontra uma mão robótica cromada. Felipe Lima Digital." /></picture>
      <video ref={video} muted playsInline preload="none" aria-hidden="true" tabIndex={-1} disablePictureInPicture />
      <button className="opening-skip" type="button" onClick={close} autoFocus>Pular abertura <span aria-hidden="true">↗</span></button>
    </dialog>
  </>;
}
