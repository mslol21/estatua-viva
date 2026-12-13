import Link from 'next/link';
import ArtworkFrame from '@/components/ArtworkFrame';
import BailarinaScroll from '@/components/BailarinaScroll';
import { ArrowUpRight } from 'lucide-react';
import { getAvailableArchivePhotos } from '@/data/acervoArtistico';

const obras = [
  { src: '/images/acervo-2026/bailarina-prateada-espelhos-em-pe.webp', title: 'Bailarina Prateada', detail: 'Performance escultural diante de espelhos — pose em pé' },
  { src: '/images/acervo-2026/bailarina-prateada-cenario-dourado.webp', title: 'Bailarina Prateada', detail: 'Composição artística em cenário com iluminação dourada' },
  { src: '/images/acervo-2026/bailarina-prateada-espelhos-pose-baixa.webp', title: 'Bailarina Prateada', detail: 'Composição contemporânea com reflexos e espelhos — pose baixa' },
  { src: '/images/acervo-2026/bailarina-prateada-cenario-violeta.webp', title: 'Bailarina Prateada', detail: 'Pose elegante em cenário com iluminação violeta' },
];

export default function GaleriaObrasVivas() {
  const setePecados = getAvailableArchivePhotos('sete-pecados');
  return (
    <section id="galeria-obras-vivas" aria-labelledby="galeria-obras-vivas-titulo" className="border-y border-champagne-gold/20 bg-[#071318] py-16 sm:py-24">
      <div className="site-container">
        <p className="eyebrow">Acervo da Estátua Viva Produções</p>
        <div className="mt-3 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="galeria-obras-vivas-titulo" className="font-serif text-3xl sm:text-5xl">
              Galeria de <span className="italic text-champagne-gold">Obras Vivas</span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-warm sm:text-base">
              Quatro registros da Bailarina Prateada em diferentes poses e cenários. As fotografias do acervo são apresentadas sem cortes, preservando a composição original.
            </p>
          </div>
          <Link href="/fim-de-ano#atracoes" className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-champagne-gold hover:underline">
            Conheça as atrações <ArrowUpRight size={16}/>
          </Link>
        </div>
        <BailarinaScroll />
        <div id="bailarina-fotos" className="mt-10 scroll-mt-24 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {obras.map((obra) => (
            <article key={obra.src} className="flex min-w-0 flex-col rounded-xl bg-[#0b1b20] p-3 sm:p-4">
              <ArtworkFrame src={obra.src} alt={obra.title + ' — ' + obra.detail.toLowerCase() + ', fotografia do acervo artístico'} sizes="(max-width: 639px) 48vw, (max-width: 1023px) 45vw, 24vw" />
              <h3 className="mt-3 text-center font-serif text-base text-[#ebd5aa]">{obra.title}</h3>
              <p className="mt-1 line-clamp-2 shrink-0 text-center text-[clamp(0.64rem,0.9vw,0.75rem)] leading-snug text-stone-warm">{obra.detail}</p>
            </article>
          ))}
        </div>
        {setePecados.length > 0 && (
          <div className="mt-14 sm:mt-20" aria-labelledby="galeria-sete-pecados-titulo">
            <p className="eyebrow">Performance artística temática</p>
            <h3 id="galeria-sete-pecados-titulo" className="mt-3 font-serif text-2xl text-[#ebd5aa] sm:text-4xl">
              Os Sete Pecados Capitais
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-stone-warm sm:text-base">
              Uma composição cênica de personagens alegóricos com figurinos de inspiração greco-romana, iluminação dramática e presença escultural.
            </p>
            <div className="mt-8 grid grid-flow-col auto-cols-[minmax(235px,78vw)] gap-3 overflow-x-auto overscroll-x-contain pb-4 snap-x snap-mandatory sm:auto-cols-[minmax(245px,42vw)] sm:gap-4 lg:grid-flow-row lg:grid-cols-5 lg:auto-cols-auto lg:gap-4 lg:overflow-visible lg:pb-0 lg:snap-none" aria-label="Cinco obras dos Sete Pecados Capitais em uma fileira">
              {setePecados.map((obra) => (
                <article key={obra.src} className="flex min-w-0 snap-start flex-col rounded-xl bg-[#0b1b20] p-3 sm:p-3">
                  <ArtworkFrame src={obra.src} alt={obra.alt} sizes="(max-width: 639px) 78vw, (max-width: 1023px) 42vw, 19vw" />
                  <h4 className="mt-3 text-center font-serif text-base text-[#ebd5aa]">{obra.title}</h4>
                  <p className="mt-1 line-clamp-2 shrink-0 text-center text-[clamp(0.64rem,0.9vw,0.75rem)] leading-snug text-stone-warm">{obra.caption}</p>
                </article>
              ))}
            </div>
          </div>
        )}
        <p className="mt-8 text-xs text-stone-warm">Imagens do acervo fornecido pela produção. Personagens, figurinos e apresentações sujeitos à disponibilidade e à avaliação técnica de cada evento.</p>
      </div>
    </section>
  );
}
