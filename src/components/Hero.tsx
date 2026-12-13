'use client';

import Image from 'next/image';
import { trackLeadAndOpenWhatsApp } from '@/lib/tracking';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Drama, Sparkles, Star, Play, RotateCcw } from 'lucide-react';
import styles from './HeroArtwork.module.css';

const HERO_ARTWORK = '/images/hero/estatua-viva-bronze-hero.webp';

const REVIEWS_URL = 'https://www.google.com/search?kgmid=/g/11yfq6b8js&hl=pt-BR&q=Est%C3%A1tua+viva';

export default function Hero() {
  const cinemaRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [manual, setManual] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean | null>(null);
  const [motionOverride, setMotionOverride] = useState(false);
  const [artworkReady, setArtworkReady] = useState(false);
  const allowsMotion = reducedMotion === false || motionOverride;

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(preference.matches);
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const cinema = cinemaRef.current;
    const hero = heroRef.current;
    const video = videoRef.current;
    if (!cinema || !hero || !video) return;
    let frame = 0;
    let pinTop = 0;
    let distance = 1;
    const enabled = allowsMotion && !manual && !videoError;

    const draw = () => {
      frame = 0;
      const view = window.innerHeight;
      const rect = hero.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= view) {
        if (manual) video.pause();
        return;
      }
      if (!enabled) return;
      // Before sticking, let oversized copy scroll into view normally.
      // The runway ends exactly where CSS releases the sticky scene.
      const start = cinema.getBoundingClientRect().top - pinTop;
      const progress = Math.min(1, Math.max(0, -start / distance));
      hero.style.setProperty('--hero-progress', String(progress));
      hero.style.setProperty('--hero-rise', `${progress * 6}%`);
      hero.style.setProperty('--hero-zoom', String(1.015 + progress * .12));
      const active = progress > .002;
      if (!active) delete video.dataset.scrubbing;
      // Prioritize the cover, then warm up the film before the first gesture.
      // If the visitor scrolls first, start loading without waiting for the cover.
      if (video.preload === 'none') {
        if (!artworkReady && window.scrollY < 2) return;
        video.preload = 'auto';
        video.load();
      }
      if (video.readyState < HTMLMediaElement.HAVE_METADATA || !Number.isFinite(video.duration)) return;
      if (video.seeking) return;
      const target = Math.min(progress * video.duration, Math.max(0, video.duration - .001));
      const tolerance = progress === 1 ? .0005 : .04;
      if (Math.abs(video.currentTime - target) > tolerance) {
        try { video.currentTime = target; } catch { return; }
      } else if (active && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        video.dataset.scrubbing = 'true';
      }
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const measure = () => {
      const height = hero.offsetHeight;
      cinema.style.setProperty('--cinema-scene-height', `${height}px`);
      pinTop = Number.parseFloat(getComputedStyle(hero).top) || 0;
      distance = Math.max(1, cinema.clientHeight - height);
      queue();
    };
    if (!manual) video.pause();
    if (!enabled) {
      delete video.dataset.scrubbing;
      for (const property of ['--hero-progress', '--hero-rise', '--hero-zoom']) {
        hero.style.removeProperty(property);
      }
    }
    const visibility = () => { if (document.hidden) video.pause(); else queue(); };
    const observer = 'ResizeObserver' in window ? new ResizeObserver(measure) : undefined;
    observer?.observe(hero);
    observer?.observe(cinema);
    measure();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('pageshow', measure);
    document.addEventListener('visibilitychange', visibility);
    for (const type of ['loadedmetadata', 'loadeddata', 'seeked']) video.addEventListener(type, queue);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', measure);
      window.removeEventListener('pageshow', measure);
      document.removeEventListener('visibilitychange', visibility);
      for (const type of ['loadedmetadata', 'loadeddata', 'seeked']) video.removeEventListener(type, queue);
    };
  }, [allowsMotion, artworkReady, manual, videoError]);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (manual) {
      video.pause();
      setManual(false);
      return;
    }
    video.muted = true;
    if (video.error) video.load();
    setVideoError(false);
    setManual(true);
    void video.play().catch(() => { setManual(false); setVideoError(true); });
  };

  return (
    <div ref={cinemaRef} className={styles.cinema} data-pin={allowsMotion && !videoError ? 'true' : undefined}>
    <section ref={heroRef} aria-labelledby="hero-title" className={`${styles.scene} hero-split relative isolate overflow-hidden border-b border-[#dfbd7c]/15`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[#061217]" />
      <div aria-hidden="true" className={styles.artwork}>
        <Image src={HERO_ARTWORK} fill sizes="(min-width: 1024px) 76vw, 100vw" alt="" priority quality={88} onLoad={() => setArtworkReady(true)} onError={() => setArtworkReady(true)} className={styles.image} />
        <span className={styles.light} />
      </div>
      <video
        id="hero-filme"
        ref={videoRef}
        src="/videos/home-hero-rolagem.mp4"
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        aria-hidden="true"
        className={styles.video}
        data-manual={manual ? 'true' : undefined}
        onError={() => { setManual(false); setVideoError(true); }}
      />
      <div aria-hidden="true" className={styles.shade} />
      <button
        type="button"
        onClick={toggleVideo}
        aria-label={manual ? 'Voltar ao efeito de rolagem' : videoError ? 'Tentar reproduzir filme da abertura novamente' : 'Reproduzir filme da abertura'}
        aria-controls="hero-filme"
        title={manual ? 'Voltar à rolagem' : 'Reproduzir filme'}
        className="hero-video-toggle absolute bottom-4 right-4 z-20 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#dfbd7c]/50 bg-[#071318]/80 text-[#f4ddaf] backdrop-blur-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4ddaf] md:bottom-7 md:right-7"
      >
        {manual ? <RotateCcw size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
      </button>
      {videoError && <span role="status" className="sr-only">O filme não carregou. A imagem da abertura continua disponível.</span>}
      {allowsMotion && !manual && !videoError && <div className={styles.progress} aria-hidden="true"><span /></div>}
      <div className="site-container relative z-10">
        <div className="hero-content-grid grid min-h-[100svh] items-center gap-10 py-20 sm:py-24 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-12 lg:py-20">
          <div className="hero-copy-entry relative z-10 w-full max-w-[680px]"><div className="hero-copy-motion">
            <div data-hero-reveal className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-[#dfbd7c]/30 bg-[#102b30]/75 px-4 py-2 text-xs leading-relaxed text-[#ead4a9] shadow-lg backdrop-blur-sm sm:text-sm">
              <Sparkles aria-hidden="true" className="h-4 w-4 shrink-0 text-[#dfbd7c]" strokeWidth={1.6} />
              <span>Experiências artísticas para eventos em todo o Brasil</span>
            </div>
            <div id="hero-title" className="font-serif text-[clamp(3.35rem,5.4vw,6rem)] font-normal leading-[0.98] tracking-[-0.035em] text-[#f6f1e8]">
              <span data-hero-reveal className="block">Você imagina.</span><span data-hero-reveal className="block italic">A gente dá</span><span data-hero-reveal className="hero-gold-shimmer block italic">vida.</span>
            </div>
            <h1 className="mt-6 max-w-[36rem] text-lg font-semibold leading-7 text-[#f1d9aa] sm:text-xl">Estátua Viva e Personagens Vivos para Eventos em São Paulo e Todo o Brasil</h1>
            <p data-hero-reveal className="mt-4 max-w-[35rem] text-base leading-7 text-[#d5d7cf] sm:text-lg">Desde 2005, criamos experiências artísticas com estátuas vivas e personagens personalizados para eventos corporativos, feiras, festas, celebrações e produções temáticas. Base em São Paulo, com apresentações em todo o Brasil.</p>
            <div data-hero-reveal className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a href="https://wa.me/5511937765250" onClick={(event) => { event.preventDefault(); trackLeadAndOpenWhatsApp({ message: "Olá! Gostaria de solicitar um orçamento para uma performance de estátua viva ou personagem. Meu evento será em [cidade], na data [data], e é do tipo [tipo de evento].", leadSource: "hero", leadLabel: "consultar_no_whatsapp" }); }} data-conversion="whatsapp_hero" className="hero-gold-button group inline-flex min-h-[56px] items-center justify-center gap-3 rounded-full bg-[#dfbd7c] px-7 py-4 text-sm font-semibold text-[#071519] shadow-[0_10px_35px_rgba(211,175,108,0.20)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#f0d49a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0d49a]">Solicitar orçamento <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transition-none" strokeWidth={1.8} /></a>
              <a href="#acervo" className="group inline-flex min-h-[56px] items-center justify-center gap-3 rounded-full border border-[#dfbd7c]/50 bg-transparent px-7 py-4 text-sm font-medium text-[#f5eee0] transition duration-300 hover:border-[#dfbd7c] hover:bg-[#dfbd7c]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0d49a]">Conheça os personagens <ArrowDown aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1 motion-reduce:transition-none" strokeWidth={1.8} /></a>
            </div>
            {reducedMotion && !videoError && (
              <button
                type="button"
                aria-pressed={motionOverride}
                aria-controls="hero-filme"
                onClick={() => {
                  videoRef.current?.pause();
                  setManual(false);
                  setMotionOverride(!motionOverride);
                }}
                className="mt-3 min-h-11 rounded-sm text-sm text-[#f4ddaf] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {motionOverride ? 'Desativar efeito de rolagem' : 'Ativar efeito de rolagem'}
              </button>
            )}
            <div className="hero-trust mt-8 flex flex-col gap-4 border-t border-[#dfbd7c]/20 pt-6 text-sm text-[#d8d5cb] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
              <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-[#f1d49d]"><Star aria-hidden="true" className="h-4 w-4 shrink-0 fill-[#dfbd7c] text-[#dfbd7c]" /><span><strong className="font-semibold text-[#f4dfb7]">5,0 no Google</strong> <span className="text-[#e3c580]" aria-label="5 estrelas">★★★★★</span> <span className="text-[#c6c8be]">· veja as avaliações</span></span></a>
              <div className="inline-flex items-center gap-2"><Drama aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#dfbd7c]" strokeWidth={1.6} /><span>Mais de 20 anos de performances desde 2005</span></div>
            </div>
          </div></div>

        </div>
        <div className="hero-bottom-strip flex items-center justify-between gap-4 border-t border-[#dfbd7c]/20 py-5 text-[10px] font-medium uppercase tracking-[0.15em] text-[#c5b28e]"><span className="hero-ticker"><span className="hero-ticker-track"><span>Performances vivas desde 2005 · Personagens para festas e eventos · Casamentos, feiras e eventos corporativos · Direção artística Rodolfo Valentino ·&nbsp;</span><span aria-hidden="true">Performances vivas desde 2005 · Personagens para festas e eventos · Casamentos, feiras e eventos corporativos · Direção artística Rodolfo Valentino ·&nbsp;</span></span></span><a href="#experiencias" className="inline-flex items-center gap-2 text-[#ead9b7] transition-colors hover:text-white"><span>{allowsMotion && !manual && !videoError ? 'Role para avançar o filme' : 'Descubra mais'}</span><ArrowDown aria-hidden="true" className="h-4 w-4" /></a></div>
      </div>
    </section>
    </div>
  );
}
