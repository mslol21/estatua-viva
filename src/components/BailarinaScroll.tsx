'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './BailarinaScroll.module.css';

const VIDEO = '/images/fim-de-ano/bailarina_prateada_hero_13s.mp4';
const POSTER = '/videos/bailarina-hd/capa.webp';

export default function BailarinaVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userChoice = useRef<'play' | 'pause' | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !('IntersectionObserver' in window)) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const sync = () => {
      if (document.hidden || !visible || userChoice.current === 'pause' || (motion.matches && userChoice.current !== 'play')) {
        video.pause();
      } else {
        video.muted = true;
        void video.play().catch(() => {});
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .32;
      sync();
    }, { threshold: [.32] });
    observer.observe(video);
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      video.pause();
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', sync);
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      userChoice.current = 'pause';
      video.pause();
      return;
    }
    userChoice.current = 'play';
    if (video.error) video.load();
    setFailed(false);
    void video.play().catch(() => setFailed(true));
  };

  return (
    <section className={styles.chapter} aria-labelledby="bailarina-piloto-titulo">
      <div className={styles.copy}>
        <h3 id="bailarina-piloto-titulo" className="font-serif text-4xl leading-tight text-[#f5e9d4] sm:text-5xl">Bailarina Prateada</h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-warm sm:text-base">Primeiro, a caracterização prateada. Depois, a artista dá vida à estátua em cena.</p>
        <div className={styles.actions}>
          <button type="button" aria-controls="bailarina-filme" onClick={toggle}>{playing ? 'Pausar vídeo' : failed ? 'Tentar reproduzir novamente' : 'Reproduzir vídeo'}</button>
          <a href="#bailarina-fotos">Ver as quatro fotos <span aria-hidden="true">↓</span></a>
        </div>
        {failed && <p role="status" className="mt-3 text-sm text-stone-warm">O vídeo não carregou. As fotos continuam disponíveis.</p>}
      </div>
      <figure className={styles.figure}>
        <video id="bailarina-filme" className={styles.video} ref={videoRef} src={VIDEO} poster={POSTER} width={720} height={1280} preload="none" muted playsInline loop
          aria-label="Bailarina Prateada: da caracterização à performance"
          onPlaying={() => { setPlaying(true); setFailed(false); }}
          onPause={() => setPlaying(false)}
          onError={() => { setFailed(true); setPlaying(false); }} />
        <figcaption>Registro do acervo · 13 segundos</figcaption>
      </figure>
    </section>
  );
}
