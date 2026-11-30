'use client';

import dynamic from 'next/dynamic';
import { trackLeadAndOpenWhatsApp } from '@/lib/tracking';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Drama, Sparkles, Star, Pause, Play } from 'lucide-react';

// Load the desktop-only canvas outside the mobile critical JavaScript path.
const HeroAtmosphereCanvas = dynamic(() => import('./motion/HeroAtmosphereCanvas'), { ssr: false });

const REVIEWS_URL = 'https://www.google.com/search?kgmid=/g/11yfq6b8js&hl=pt-BR&q=Est%C3%A1tua+viva';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [pausedByUser, setPausedByUser] = useState(false);
  const [showDesktopAtmosphere, setShowDesktopAtmosphere] = useState(false);


  const [videoError, setVideoError] = useState(false);
  const userPausedRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    video.muted = true;
    video.defaultMuted = true;

    const start = () => {
      if (document.hidden || motion.matches || userPausedRef.current || videoError) return;
      if (video.preload === 'none') {
        video.preload = 'metadata';
        video.load();
      }
      if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
      video.play().catch(() => setPausedByUser(true));
    };
    const visibility = () => {
      if (document.hidden) video.pause();
      else start();
    };
    const motionChange = () => {
      if (motion.matches) { video.pause(); setPausedByUser(true); }
      else start();
    };
    const playing = () => setPausedByUser(false);
    const failed = () => { setVideoError(true); setPausedByUser(true); };
    video.addEventListener('canplay', start);
    video.addEventListener('playing', playing);
    video.addEventListener('error', failed);
    document.addEventListener('visibilitychange', visibility);
    window.addEventListener('pageshow', start);
    window.addEventListener('focus', start);
    motion.addEventListener('change', motionChange);
    const startTimer = window.setTimeout(start, 180);

    return () => {
      window.clearTimeout(startTimer);
      video.removeEventListener('canplay', start);
      video.removeEventListener('playing', playing);
      video.removeEventListener('error', failed);
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('pageshow', start);
      window.removeEventListener('focus', start);
      motion.removeEventListener('change', motionChange);
    };
  }, [videoError]);

  // The background video stays independent; expensive canvas effects only mount
  // on desktop and after initial paint, preserving reduced-motion preferences.
  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const sync = () => {
      if (timeout) clearTimeout(timeout);
      if (!media.matches) {
        setShowDesktopAtmosphere(false);
        return;
      }
      timeout = setTimeout(() => setShowDesktopAtmosphere(true), 1500);
    };
    sync();
    media.addEventListener('change', sync);
    return () => {
      if (timeout) clearTimeout(timeout);
      media.removeEventListener('change', sync);
    };
  }, []);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      userPausedRef.current = true;
      video.pause();
      setPausedByUser(true);
      return;
    }
    userPausedRef.current = false;
    setVideoError(false);
    video.muted = true;
    if (video.error) video.load();
    video.play().then(() => setPausedByUser(false)).catch(() => setPausedByUser(true));
  };

  return (
    <section ref={heroRef} aria-labelledby="hero-title" className="hero-split relative isolate overflow-hidden border-b border-[#dfbd7c]/15">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[#061217]" />
      <div
        aria-hidden="true"
        className="hero-immersive-background pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{ left: 0, maskImage: 'none', WebkitMaskImage: 'none' }}
      >
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          aria-hidden="true"
          className="hero-background-video absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src="/videos/home-hero.mp4?v=20261130c" type="video/mp4" />
        </video>
      </div>
      <div
        aria-hidden="true"
        className="hero-video-shade pointer-events-none absolute inset-0 z-[2]"
      />
      <div aria-hidden="true" className="hero-immersive-light pointer-events-none absolute inset-0 z-[2] opacity-30" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 -z-10 h-[32rem] w-[32rem] rounded-full bg-[#d3af6c]/10 blur-[110px]" />
      {showDesktopAtmosphere && <div className="hidden md:block"><HeroAtmosphereCanvas hero={heroRef} /></div>}
      <button
        type="button"
        onClick={toggleVideo}
        aria-label={videoError ? 'Tentar carregar vídeo novamente' : pausedByUser ? 'Reproduzir vídeo de fundo' : 'Pausar vídeo de fundo'}
        aria-pressed={pausedByUser}
        className="hero-video-toggle absolute bottom-4 right-4 z-20 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#dfbd7c]/50 bg-[#071318]/80 text-[#f4ddaf] backdrop-blur-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4ddaf] md:bottom-7 md:right-7"
      >
        {pausedByUser ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
      </button>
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
            <div className="hero-trust mt-8 flex flex-col gap-4 border-t border-[#dfbd7c]/20 pt-6 text-sm text-[#d8d5cb] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
              <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-[#f1d49d]"><Star aria-hidden="true" className="h-4 w-4 shrink-0 fill-[#dfbd7c] text-[#dfbd7c]" /><span><strong className="font-semibold text-[#f4dfb7]">5,0 no Google</strong> <span className="text-[#e3c580]" aria-label="5 estrelas">★★★★★</span> <span className="text-[#c6c8be]">· veja as avaliações</span></span></a>
              <div className="inline-flex items-center gap-2"><Drama aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#dfbd7c]" strokeWidth={1.6} /><span>Mais de 20 anos de performances desde 2005</span></div>
            </div>
          </div></div>

        </div>
        <div className="hero-bottom-strip flex items-center justify-between gap-4 border-t border-[#dfbd7c]/20 py-5 text-[10px] font-medium uppercase tracking-[0.15em] text-[#c5b28e]"><span className="hero-ticker"><span className="hero-ticker-track"><span>Performances vivas desde 2005 · Personagens para festas e eventos · Casamentos, feiras e eventos corporativos · Direção artística Rodolfo Valentino ·&nbsp;</span><span aria-hidden="true">Performances vivas desde 2005 · Personagens para festas e eventos · Casamentos, feiras e eventos corporativos · Direção artística Rodolfo Valentino ·&nbsp;</span></span></span><a href="#experiencias" className="inline-flex items-center gap-2 text-[#ead9b7] transition-colors hover:text-white"><span>Descubra mais</span><ArrowDown aria-hidden="true" className="h-4 w-4" /></a></div>
      </div>
    </section>
  );
}
