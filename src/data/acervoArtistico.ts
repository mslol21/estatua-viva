/**
 * Catálogo de fotos do arquivo estatuaviva.rar (25/11/2026).
 * Somente materiais reais fornecidos pela produção. Pastas com arquivos pendentes
 * são detectadas no servidor; enquanto não estiverem no repo, usamos imagens reais
 * já publicadas, evitando requisições 404 e fotos artificiais.
 */
import fs from 'node:fs';
import path from 'node:path';

export type ArchiveCategory = 'bailarina' | 'classicas-evento' | 'sete-pecados' | 'esculturas' | 'quadros-vivos' | 'corporativos' | 'culturais' | 'personagens' | 'bastidores';
export type ArchivePhoto = { src: string; title: string; alt: string; category: ArchiveCategory; caption: string; kind?: 'editorial' | 'artwork' };
const fromArchive = (slug: string) => `/images/acervo-2026/${slug}.webp`;
const item = (slug: string, title: string, category: ArchiveCategory, caption: string, kind: 'editorial' | 'artwork' = 'artwork'): ArchivePhoto =>
  ({ src: fromArchive(slug), title, category, alt: title + ' — foto real do acervo da Estátua Viva Produções', caption, kind });

export const newArchivePhotos: ArchivePhoto[] = [
  item('esculturas-classicas-dupla-evento','Dionísio e Hera — Dupla Escultural','classicas-evento','Dionísio, associado ao vinho, e Hera, esposa de Zeus, em composição de estátuas vivas'),
  item('esculturas-classicas-personagem-uvas','Dionísio — Deus do Vinho','classicas-evento','Personagem mitológico com uvas em recepção de evento'),
  item('esculturas-classicas-musa-lira','Hera — Escultura Viva com Lira','classicas-evento','Hera, esposa de Zeus, representada em composição escultural com lira dourada'),
  item('esculturas-classicas-personagem-recepcao','Dionísio — Recepção e Celebração','classicas-evento','Estátua viva de Dionísio em apresentação durante uma celebração'),
  item('hera-escultura-pedra-frontal','Hera — Escultura em Pedra (Frontal)','classicas-evento','Vista frontal da personagem em composição escultural cinza'),
  item('hera-escultura-pedra-completa','Hera — Escultura em Pedra (Completa)','classicas-evento','Composição completa da escultura e seus detalhes'),
  item('hera-escultura-pedra-lateral','Hera — Escultura em Pedra (Lateral)','classicas-evento','Vista lateral da caracterização artística'),
  item('hera-escultura-pedra-detalhe','Hera — Escultura em Pedra (Detalhe)','classicas-evento','Variação da escultura com elementos dourados'),
  item('sete-pecados-elenco-palco','Elenco dos Sete Pecados','sete-pecados','Composição coletiva de estátuas vivas na performance temática','editorial'),
  item('hera-escultura-pedra-frontal','Hera — Escultura Viva em Pedra','sete-pecados','Registro escultural do repertório mitológico da produção','editorial'),
  item('sete-pecados-personagem-oferenda','Personagem Alegórico — Oferenda','sete-pecados','Personagem escultural em figurino clássico e iluminação violeta','editorial'),
  item('sete-pecados-personagem-espelho','Personagem Alegórica — Espelho','sete-pecados','Estátua viva de inspiração clássica com espelho em cenário de luz verde','editorial'),
  item('escultura-pedra-ensaio-cenografico','Escultura Viva em Pedra — Personagem','sete-pecados','Personagem com caracterização cinza integrada à escultura de pedra','editorial'),
  item('dupla-esculturas-recepcao','Dupla Escultural','esculturas','Dois artistas caracterizados em uma composição de recepção'),
  item('personagem-classico-uvas','Personagem Clássico','esculturas','Detalhe de figurino clássico com elementos de uvas'),
  item('dupla-catrinas-tematicas','Catrinas Temáticas','personagens','Caracterizações temáticas com maquiagem e flores'),
  item('personagens-epoca-casal-jardim','Casal de Época — Jardim','personagens','Dupla com figurinos de época e sombrinha em ambiente externo'),
  item('personagens-epoca-casal-museu','Casal de Época — Museu','personagens','Dupla com trajes históricos em frente a edifício de arquitetura clássica'),
  item('bailarina-prateada-espelhos-pose-baixa','Bailarina Prateada — Pose Escultural','bailarina','Pose baixa diante de espelhos'),
  item('bailarina-prateada-espelhos-em-pe','Bailarina Prateada — Movimento','bailarina','Pose em pé com reflexos em espelhos'),
  item('bailarina-prateada-cenario-dourado','Bailarina Prateada — Luz Dourada','bailarina','Composição artística com iluminação dourada'),
  item('bailarina-prateada-cenario-violeta','Bailarina Prateada — Luz Violeta','bailarina','Composição artística com iluminação violeta'),
  item('escultura-pedra-ensaio-cenografico','Escultura em Pedra','esculturas','Caracterização cinza em cenário escultural'),
  item('escultura-pedra-lira','Escultura com Lira','esculturas','Personagem com estrutura de pedra e lira dourada'),
  item('quadro-vivo-monet-moldura-original','Quadro Vivo — Pintura e Personagem','quadros-vivos','Personagem com sombrinha diante de pintura emoldurada','editorial'),
  item('quadro-vivo-monet-atelie-original','Quadro Vivo — Ateliê de Época','quadros-vivos','Interação com personagem escultural em cenário de ateliê','editorial'),
  item('quadro-vivo-monet-fonte-original','Quadro Vivo — Fonte e Sombrinha','quadros-vivos','Personagem com figurino de época em cenário com fonte','editorial'),
  item('quadro-vivo-monet-paisagem-original','Quadro Vivo — Paisagem Impressionista','quadros-vivos','Composição fotográfica diante de cenário de pintura','editorial'),
  item('personagens-estatuas-verdes-rua','Toy Story — Sargento','culturais','Intervenção artística de estátua viva soldadinho de brinquedo em praça pública'),
  item('grupo-performers-dourados-palco','Elenco Dourado no Palco','corporativos','Performance coletiva com figurinos dourados em palco','editorial'),
  item('personagem-fantastico-escuro','Personagem Fantástico','personagens','Caracterização cênica com asas'),
  item('personagem-fantastico-cenario','Personagem em Cenário Temático','personagens','Figura fantástica em ambiente de apresentação'),
  item('personagens-alados-area-publica','Personagens Alados','culturais','Apresentação de personagens alados em espaço aberto'),
  item('elenco-estatuas-grupo-externo','Elenco Escultural','bastidores','Grupo de artistas em caracterização escultural','editorial'),
  item('trio-esculturas-externo','Projeto Cultural — Casa Museu Ema Klabin','culturais','Criação, elaboração e produção geral'),
  item('preparacao-artistas-cena','Preparação de Elenco','bastidores','Registros de caracterização antes da apresentação','editorial'),
  item('caracterizacao-close','Detalhes de Maquiagem','bastidores','Detalhe da maquiagem artística','editorial'),
  item('bastidores-ensaio-espaco-cultural','Registro de Ensaio','bastidores','Preparação do espaço e da composição cênica','editorial'),
  item('personagem-cartola-bastidores','Personagem em Preparação','bastidores','Caracterização temática em andamento','editorial'),
];

const existingFallback: ArchivePhoto[] = [
  { src: '/images/fim-de-ano/escultura_prata_nova.webp', title: 'Bailarina Prateada', category:'bailarina', alt:'Bailarina prateada em composição com espelhos',caption:'Acervo de performances esculturais' },
  { src: '/images/fim-de-ano/escultura_cenografica_nova.webp', title: 'Bailarina Prateada — Luz Cênica', category:'bailarina', alt:'Bailarina prateada com moldura iluminada',caption:'Fotografia do acervo artístico' },
  { src: '/images/fim-de-ano/escultura_dupla_nova.webp', title: 'Dupla Escultural', category:'esculturas',alt:'Dupla de estátuas vivas',caption:'Composição artística de recepção' },
  { src: '/images/estatuas-vivas/estatua-viva-musa-lira-ouro.webp', title: 'Musa com Lira', category:'esculturas',alt:'Estátua viva dourada com lira',caption:'Escultura viva de inspiração clássica' },
  { src: '/images/personagens/monet-le-reve-um-sonho-imersivo-1-768x1150.webp', title: 'Quadro Vivo',category:'quadros-vivos',alt:'Personagem em composição artística de pintura',caption:'Experiência de arte viva' },
  { src: '/images/personagens/monet-le-reve-um-sonho-imersivo-2-768x1150.webp', title: 'Performance Imersiva',category:'quadros-vivos',alt:'Registro de apresentação artística temática',caption:'Composição inspirada em artes visuais' },
  { src: '/images/cases/recepcao-gala-dionisio-cafu.webp', title: 'Recepção de Gala',category:'corporativos',alt:'Estátua viva em recepção de evento',caption:'Registro de evento',kind:'editorial' },
  { src: '/images/confraternizacoes/ninfa-e-dionisio-festa-debutante-1.webp', title: 'Dupla em Recepção',category:'corporativos',alt:'Dupla de estátuas vivas em recepção',caption:'Registro de evento',kind:'editorial' },
  { src: '/images/estatuas-vivas/estatua-viva-colheita-terracota.webp', title: 'Arte Escultural',category:'culturais',alt:'Estátua viva com figurino terracota',caption:'Personagem do repertório artístico' },
  { src: '/images/estatuas-vivas/estatua-viva-anjo-branco-1.webp', title: 'Personagem Alado',category:'culturais',alt:'Estátua viva branca com asas',caption:'Repertório artístico para projetos culturais' },
  { src: '/images/personagens/caveira-mexicana-katrina-e-miguelito-4-768x1024.webp', title: 'Catrinas',category:'personagens',alt:'Personagens Catrinas com caracterização temática',caption:'Personagens temáticos' },
  { src: '/images/personagens/mimicos-1-768x512.webp', title: 'Mímicos',category:'personagens',alt:'Mímicos em apresentação',caption:'Intervenções e personagens temáticos',kind:'editorial' },
];

export const galleryCategories: { key:ArchiveCategory; title:string; description:string }[] = [
  {key:'bailarina',title:'Bailarina Prateada',description:'Diferentes poses e composições da mesma personagem'},
  {key:'classicas-evento',title:'Dionísio e Hera — Esculturas Vivas',description:'Fotografias reais de Dionísio e Hera, com novas perspectivas da composição escultural em pedra'},
  {key:'sete-pecados',title:'Os Sete Pecados Capitais — Performance Alegórica',description:'Personagens de inspiração greco-romana em uma experiência artística temática'},
  {key:'quadros-vivos',title:'Quadros Vivos',description:'Composições cênicas e referências às artes visuais'},
  {key:'corporativos',title:'Recepções e Palco',description:'Performances e presenças artísticas em eventos'},
  {key:'culturais',title:'Projetos de Coautoria Cultural',description:'Projetos desenvolvidos para espaços da cultura brasileira, exposições e patrimônio histórico, com criação e produção artística'},
  {key:'personagens',title:'Personagens Temáticos',description:'Caracterizações especiais para projetos e eventos'},
  {key:'bastidores',title:'Processo Criativo',description:'Ensaios, maquiagem e preparação do elenco'},
];

export const culturalProjects = [
  {
    title: 'Casa Museu Ema Klabin',
    description: 'Projeto cultural com criação, elaboração e produção geral. Registros do elenco de estátuas vivas no espaço museológico.',
    photos: [
      item('trio-esculturas-externo', 'Elenco escultural e arquitetura do museu', 'culturais', 'Artistas caracterizados com a arquitetura do espaço ao fundo', 'editorial'),
      item('elenco-estatuas-grupo-externo', 'Composição de estátuas vivas', 'culturais', 'Elenco escultural em composição coletiva nos jardins', 'editorial'),
    ],
  },
  {
    title: 'Monet Le Rêve — Alphaville, Barueri',
    description: 'Intervenção artística na exposição Monet Le Rêve, com personagem de época e composições inspiradas na pintura impressionista.',
    photos: [
      item('quadro-vivo-monet-moldura-original', 'Personagem diante da obra', 'culturais', 'Interação entre personagem e pintura na exposição', 'editorial'),
      item('quadro-vivo-monet-fonte-original', 'Personagem em cenário imersivo', 'culturais', 'Personagem com sombrinha no espaço expositivo', 'editorial'),
    ],
  },
  {
    title: 'Museu do Ipiranga — Personagens do Século XIX',
    description: 'Personagens de época em diálogo com a arquitetura e a memória histórica brasileira.',
    photos: [
      item('personagens-epoca-casal-museu', 'Personagens diante do Museu do Ipiranga', 'culturais', 'Casal caracterizado com a fachada histórica ao fundo', 'editorial'),
      item('personagens-epoca-casal-jardim', 'Personagens de época nos jardins', 'culturais', 'Casal com figurinos históricos em ambiente externo', 'editorial'),
    ],
  },
] satisfies { title: string; description: string; photos: ArchivePhoto[] }[];

export function getAvailableArchivePhotos(category: ArchiveCategory): ArchivePhoto[] {
  const uploaded = newArchivePhotos.filter(p => p.category === category && fs.existsSync(path.join(process.cwd(), 'public', p.src.slice(1))));
  if (category === 'sete-pecados') return uploaded;
  return uploaded.length ? uploaded : existingFallback.filter(p=>p.category===category);
}
