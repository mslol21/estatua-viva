'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './BailarinaScroll.module.css';

const VIDEO = '/images/fim-de-ano/bailarina_prateada_hero_13s.mp4';
const POSTER = '/videos/bailarina-hd/capa.webp';
// 78 frames at 6 fps from the 720 × 1280 master, split into 4 × 4 sheets.
const SHEETS = Array.from({ length: 5 }, (_, i) => `/videos/bailarina-hd/parte-${i}.webp`);
const LAST_FRAME = 77;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export default function BailarinaScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersMotion, setPrefersMotion] = useState(false);
  const [optedIn, setOptedIn] = useState(false);
  const [manual, setManual] = useState(false);
  const [canPin, setCanPin] = useState(false);
  const [mediaError, setMediaError] = useState(false);
  const [sheetStatus, setSheetStatus] = useState<'idle' | 'ready' | 'error'>('idle');
  const pin = canPin && (prefersMotion || optedIn) && sheetStatus !== 'error';
  const following = pin && !manual;

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: no-preference)');
    const sync = () => { setPrefersMotion(preference.matches); setOptedIn(false); };
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const chapter = sectionRef.current;
    const scene = sceneRef.current;
    const copy = copyRef.current;
    const caption = captionRef.current;
    const header = document.querySelector<HTMLElement>('header.site-header');
    if (!chapter || !scene || !copy || !caption) return;
    const measure = () => {
      const viewport = Math.min(window.innerHeight, window.visualViewport?.height ?? window.innerHeight);
      const inset = (header?.offsetHeight ?? 0) + 10;
      const css = getComputedStyle(scene);
      const padding = parseFloat(css.paddingTop) + parseFloat(css.paddingBottom);
      const stack = css.getPropertyValue('--stage-stacked').trim() === '1';
      const room = viewport - inset - 18 - padding;
      const reserve = caption.offsetHeight + 8 + (stack ? copy.offsetHeight + parseFloat(css.rowGap) : 0);
      const photoHeight = room - reserve;
      const fits = photoHeight >= 180 && (stack || room >= copy.offsetHeight);
      chapter.style.setProperty('--stage-top', `${inset}px`);
      chapter.style.setProperty('--stage-width', `${Math.max(0, Math.floor(photoHeight * 9 / 16))}px`);
      setCanPin(fits);
    };
    const geometry = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : undefined;
    if (header) geometry?.observe(header);
    geometry?.observe(copy);
    geometry?.observe(caption);
    measure();
    window.addEventListener('resize', measure);
    window.visualViewport?.addEventListener('resize', measure);
    return () => {
      geometry?.disconnect();
      window.removeEventListener('resize', measure);
      window.visualViewport?.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!following || !section || sheetStatus !== 'idle') return;
    let cancelled = false;
    let observer: IntersectionObserver | undefined;
    const load = () => {
      observer?.disconnect();
      Promise.all(SHEETS.map((src) => {
        const sheet = new Image();
        sheet.src = src;
        return sheet.decode();
      }))
        .then(() => { if (!cancelled) setSheetStatus('ready'); })
        .catch(() => { if (!cancelled) setSheetStatus('error'); });
    };
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) load();
      }, { rootMargin: '560px 0px' });
      observer.observe(section);
    } else {
      load();
    }
    return () => { cancelled = true; observer?.disconnect(); };
  }, [following, sheetStatus]);

  useEffect(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;
    const frame = frameRef.current;
    const reel = reelRef.current;
    if (!following || sheetStatus !== 'ready' || !section || !scene || !frame || !reel) return;
    let job = 0;
    let last = -1;
    const draw = () => {
      job = 0;
      const rect = frame.getBoundingClientRect();
      const view = Math.min(window.innerHeight, window.visualViewport?.height ?? window.innerHeight);
      if (rect.bottom <= 0 || rect.top >= view) return;
      const stickyTop = parseFloat(getComputedStyle(scene).top);
      const travel = section.clientHeight - scene.offsetHeight;
      if (!Number.isFinite(stickyTop) || travel < 1) return;
      const offset = stickyTop - section.getBoundingClientRect().top - section.clientTop;
      // Hold the first still until the entire artwork is inside the viewport
      // and the stage has docked. Hold the last still before release.
      const visible = rect.top >= stickyTop - 1 && rect.bottom <= view - 1;
      const run = travel * .89;
      const progress = offset <= 24 ? 0 : visible ? clamp((offset - 24) / run) : null;
      if (progress === null) return;
      const index = Math.round(progress * LAST_FRAME);
      if (index === last) return;
      last = index;
      const local = index % 16;
      reel.style.backgroundImage = `url(${SHEETS[Math.floor(index / 16)]})`;
      reel.style.backgroundPosition = `${(local % 4) / 3 * 100}% ${Math.floor(local / 4) / 3 * 100}%`;
      section.style.setProperty('--bailarina-progress', String(index / LAST_FRAME));
      section.dataset.chapter = index < 31 ? 'backstage' : 'stage';
    };
    const queue = () => { if (!job) job = requestAnimationFrame(draw); };
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => { if (entry.isIntersecting) queue(); })
      : undefined;
    observer?.observe(frame);
    queue();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue, { passive: true });
    window.addEventListener('pageshow', queue);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(job);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      window.removeEventListener('pageshow', queue);
    };
  }, [following, sheetStatus]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (manual) {
      video?.pause();
      if (!prefersMotion) setOptedIn(true);
      setManual(false);
    } else {
      setManual(true);
      if (video?.error) video.load();
      setMediaError(false);
      void video?.play().catch(() => {});
    }
  };
  const showReel = following && sheetStatus === 'ready';
  const showPlayer = manual && !mediaError;
  const canEnableScroll = canPin && !prefersMotion && !optedIn && !manual && sheetStatus !== 'error';

  return (
    <section ref={sectionRef} className={styles.chapter} data-enhanced={pin ? 'true' : undefined} aria-labelledby="bailarina-piloto-titulo">
      <div ref={sceneRef} className={styles.scene}>
        <div ref={copyRef} className={styles.copy}>
          <h3 id="bailarina-piloto-titulo" className="font-serif text-4xl leading-tight text-[#f5e9d4] sm:text-5xl">Bailarina Prateada</h3>
          <p className={`${styles.description} mt-4 max-w-md text-sm leading-relaxed text-stone-warm sm:text-base`}>Primeiro, a caracterização prateada. Depois, a artista dá vida à estátua em cena.</p>
          <p className={`${styles.hint} mt-5 text-xs text-stone-warm`} aria-live="polite">
            {mediaError ? 'O vídeo não carregou. Você ainda pode ver as fotos ou voltar à rolagem.'
              : showPlayer ? 'O vídeo está no modo de reprodução manual.'
              : following ? 'Role para avançar. A cena fica fixa até o fim.'
              : sheetStatus === 'error' ? 'O efeito não carregou. Você pode assistir ao vídeo ou ver as fotos.'
              : !canPin ? 'Assista ao vídeo ou continue para as fotos.'
              : 'Ative o efeito ou assista ao vídeo.'}
          </p>
          <div className={styles.actions}>
            <button type="button" aria-controls="bailarina-filme" onClick={togglePlayback}>
              {manual ? sheetStatus === 'error' ? 'Fechar vídeo' : 'Voltar à rolagem' : 'Assistir ao vídeo'}
            </button>
            {canEnableScroll && <button type="button" onClick={() => setOptedIn(true)}>Ativar efeito de rolagem</button>}
            <a href="#bailarina-fotos">Ver as quatro fotos <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <figure className={styles.figure}>
          <div ref={frameRef} className={styles.frame}>
            <div className={styles.poster} aria-hidden="true" />
            <div ref={reelRef} className={styles.reel} data-visible={showReel ? 'true' : undefined} aria-hidden="true" />
            <video id="bailarina-filme" ref={videoRef} src={VIDEO} poster={POSTER} width={720} height={1280} preload="none" playsInline controls={showPlayer} hidden={!showPlayer} aria-label="Bailarina Prateada: da caracterização à performance" onError={() => setMediaError(true)} />
          </div>
          <div className={styles.track} data-active={showReel ? 'true' : undefined} aria-hidden="true"><span /></div>
          <figcaption ref={captionRef}>
            <span className={styles.stage} data-visible={showReel ? 'true' : undefined} aria-hidden="true"><span>Bastidores</span><span>Em cena</span></span>
            <span>Registro do acervo · 13 segundos</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
