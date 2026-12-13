'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './BailarinaScroll.module.css';

const VIDEO = '/videos/bailarina-prateada-rolagem.mp4';
const POSTER = '/videos/bailarina-prateada-rolagem.webp';
// 78 frames at 6 fps, packed left-to-right into a 10 × 8 WebP grid.
const SHEET = '/videos/bailarina-prateada-quadros.webp';
const LAST_FRAME = 77;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export default function BailarinaScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersMotion, setPrefersMotion] = useState(false);
  const [optedIn, setOptedIn] = useState(false);
  const [manual, setManual] = useState(false);
  const [mediaError, setMediaError] = useState(false);
  const [sheetStatus, setSheetStatus] = useState<'idle' | 'ready' | 'error'>('idle');
  const following = (prefersMotion || optedIn) && !manual && sheetStatus !== 'error';

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: no-preference)');
    const sync = () => { setPrefersMotion(preference.matches); setOptedIn(false); };
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!following || !section || sheetStatus !== 'idle') return;
    let cancelled = false;
    let observer: IntersectionObserver | undefined;
    const load = () => {
      observer?.disconnect();
      const sheet = new Image();
      sheet.src = SHEET;
      sheet.decode()
        .then(() => { if (!cancelled) setSheetStatus('ready'); })
        .catch(() => { if (!cancelled) setSheetStatus('error'); });
    };
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) load();
      }, { rootMargin: '280px 0px' });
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
      const view = window.innerHeight;
      if (rect.bottom < 0 || rect.top > view) return;
      const style = getComputedStyle(scene);
      const distance = section.offsetHeight - scene.offsetHeight;
      const progress = style.position === 'sticky' && distance > 0
        ? clamp(((parseFloat(style.top) || 0) - section.getBoundingClientRect().top) / distance)
        : clamp((view * .88 - rect.top) / Math.max(210, view * .63));
      const index = Math.round(progress * LAST_FRAME);
      if (index === last) return;
      last = index;
      reel.style.backgroundPosition = `${(index % 10) / 9 * 100}% ${Math.floor(index / 10) / 7 * 100}%`;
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
  const canEnableScroll = !prefersMotion && !optedIn && !manual && sheetStatus !== 'error';

  return (
    <section ref={sectionRef} className={styles.chapter} data-enhanced={(prefersMotion || optedIn) && sheetStatus !== 'error' ? 'true' : undefined} aria-labelledby="bailarina-piloto-titulo">
      <div ref={sceneRef} className={styles.scene}>
        <div>
          <h3 id="bailarina-piloto-titulo" className="font-serif text-4xl leading-tight text-[#f5e9d4] sm:text-5xl">Bailarina Prateada</h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-warm sm:text-base">Primeiro, a caracterização prateada. Depois, a artista dá vida à estátua em cena.</p>
          <p className="mt-5 text-xs text-stone-warm" aria-live="polite">
            {mediaError ? 'O vídeo não carregou. Você ainda pode ver as fotos ou voltar à rolagem.'
              : showPlayer ? 'O vídeo está no modo de reprodução manual.'
              : following ? 'Role para baixo e para cima para ver a transformação.'
              : sheetStatus === 'error' ? 'O efeito não carregou. Você pode assistir ao vídeo ou ver as fotos.'
              : 'A imagem fica estática até você ativar o efeito ou reproduzir o vídeo.'}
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
            <div ref={reelRef} className={styles.reel} data-visible={showReel ? 'true' : undefined} style={showReel ? { backgroundImage: `url(${SHEET})` } : undefined} aria-hidden="true" />
            <video id="bailarina-filme" ref={videoRef} src={VIDEO} poster={POSTER} width={432} height={768} preload="none" playsInline controls={showPlayer} hidden={!showPlayer} aria-label="Bailarina Prateada: da caracterização à performance" onError={() => setMediaError(true)} />
          </div>
          <div className={styles.track} data-active={showReel ? 'true' : undefined} aria-hidden="true"><span /></div>
          <figcaption>
            <span className={styles.stage} data-visible={showReel ? 'true' : undefined} aria-hidden="true"><span>Bastidores</span><span>Em cena</span></span>
            <span>Registro do acervo · 13 segundos</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
