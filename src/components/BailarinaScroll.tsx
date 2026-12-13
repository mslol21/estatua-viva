'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './BailarinaScroll.module.css';

const VIDEO = '/videos/bailarina-prateada-rolagem.mp4';
const POSTER = '/videos/bailarina-prateada-rolagem.webp';
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export default function BailarinaScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<HTMLSpanElement>(null);
  const [available, setAvailable] = useState(false);
  const [manual, setManual] = useState(false);
  const [failed, setFailed] = useState(false);
  const following = available && !manual && !failed;

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: no-preference)');
    if (!('IntersectionObserver' in window)) return;
    const sync = () => setAvailable(preference.matches);
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;
    const frame = frameRef.current;
    const video = videoRef.current;
    const track = trackRef.current;
    if (!following || !section || !scene || !frame || !video || !track) return;

    video.pause();
    let job = 0;
    let visible = false;

    const draw = () => {
      job = 0;
      if (!visible || video.readyState < 1 || !Number.isFinite(video.duration) || video.duration <= 0) return;
      const sticky = getComputedStyle(scene);
      const distance = section.offsetHeight - scene.offsetHeight;
      const view = window.innerHeight;
      const progress = sticky.position === 'sticky' && distance > 0
        ? clamp(((parseFloat(sticky.top) || 0) - section.getBoundingClientRect().top) / distance)
        : clamp((view * .88 - frame.getBoundingClientRect().top) / Math.max(240, view * .66));
      if (video.seeking) return;
      track.style.transform = `scaleX(${clamp(video.currentTime / video.duration)})`;
      const target = Math.min(progress * video.duration, video.duration - .05);
      if (Math.abs(video.currentTime - target) >= .045) {
        try {
          video.currentTime = Math.max(0, target);
        } catch {
          // Alguns navegadores só permitem a busca depois que mais dados chegam.
        }
      }
    };

    const queue = () => {
      if (visible && !job) job = requestAnimationFrame(draw);
    };
    const warmup = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      video.preload = 'auto';
      warmup.disconnect();
    }, { rootMargin: '220px 0px' });
    warmup.observe(section);

    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) queue();
      else { cancelAnimationFrame(job); job = 0; }
    });
    onScreen.observe(frame);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue, { passive: true });
    window.addEventListener('pageshow', queue);
    video.addEventListener('loadeddata', queue);
    video.addEventListener('seeked', queue);

    return () => {
      warmup.disconnect();
      onScreen.disconnect();
      cancelAnimationFrame(job);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      window.removeEventListener('pageshow', queue);
      video.removeEventListener('loadeddata', queue);
      video.removeEventListener('seeked', queue);
    };
  }, [following]);

  return (
    <div ref={sectionRef} className={styles.chapter} data-enhanced={available && !failed ? 'true' : undefined} aria-labelledby="bailarina-piloto-titulo">
      <div ref={sceneRef} className={styles.scene}>
        <div className={styles.copy}>
          <p className="eyebrow">01 / Acervo em movimento</p>
          <h3 id="bailarina-piloto-titulo" className="mt-3 font-serif text-4xl leading-tight text-[#f5e9d4] sm:text-5xl">
            Bailarina <em className="text-champagne-gold">Prateada</em>
          </h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-warm sm:text-base">
            Da caracterização à performance. Um registro do acervo mostra como a artista se transforma em obra viva.
          </p>
          <p className="mt-5 text-xs text-stone-warm">
            {following ? 'Role para avançar ou voltar no vídeo.' : 'Use os controles do vídeo ou veja as fotografias do acervo.'}
          </p>
          <div className={styles.actions}>
            {available && !failed && (
              <button type="button" aria-controls="bailarina-filme" onClick={() => setManual((value) => !value)}>
                {following ? 'Usar player' : 'Voltar ao modo rolagem'}
              </button>
            )}
            <a href="#bailarina-fotos">Ver as quatro fotos <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <figure className={styles.figure}>
          <div ref={frameRef} className={styles.frame}>
            <video
              id="bailarina-filme"
              ref={videoRef}
              src={VIDEO}
              poster={POSTER}
              width={432}
              height={768}
              preload="none"
              playsInline
              muted
              controls={!following && !failed}
              aria-label="Bailarina Prateada: da caracterização à performance"
              onError={() => setFailed(true)}
            />
            {failed && <p className={styles.error}>O vídeo não carregou. <a href="#bailarina-fotos">Veja as fotos do acervo.</a></p>}
          </div>
          {following && <div className={styles.track} aria-hidden="true"><span ref={trackRef} /></div>}
          <figcaption>Registro do acervo · 13 segundos</figcaption>
        </figure>
      </div>
    </div>
  );
}
