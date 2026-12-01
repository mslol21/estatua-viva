import type { Metadata } from 'next';
import InstitutionalLanding, { type InstitutionalPageData } from '@/components/InstitutionalLanding';
import { SITE_URL } from '@/lib/site-config';

const data: InstitutionalPageData = {
  "slug": "eventos-culturais",
  "eyebrow": "Projetos de coautoria cultural e espaços da cultura brasileira",
  "title": "Arte viva em",
  "emphasis": "espaços culturais.",
  "intro": "Criamos, elaboramos e produzimos projetos de coautoria cultural, levando estátuas vivas e personagens a museus, exposições, espaços da cultura brasileira e programações públicas. Cada intervenção dialoga com o patrimônio, a curadoria e a experiência do visitante.",
  "photo": "/images/acervo-2026/trio-esculturas-externo.webp",
  "photoAlt": "Elenco de estátuas vivas em caracterização escultural diante da arquitetura da Casa Museu Ema Klabin",
  "photoCaption": "Registro do projeto cultural Casa Museu Ema Klabin. Fotografias reais do acervo da produção.",
  "audience": "Museus, centros culturais, curadores, produtores e secretarias de cultura",
  "cardTitle": "Projetos culturais, museus e experiências artísticas",
  "cardIntro": "Da concepção artística à apresentação: coautoria, desenvolvimento de personagens e integração das performances à identidade de cada espaço cultural.",
  "services": [
    {
      "title": "Festivais e mostras de arte",
      "description": "Performances estáticas ou itinerantes como parte de uma programação artística, respeitando o conceito curatorial."
    },
    {
      "title": "Feiras culturais e espaços públicos",
      "description": "Personagens e esculturas vivas em locais de circulação, com interação planejada e orientação da organização."
    },
    {
      "title": "Celebrações históricas e temáticas",
      "description": "Possibilidades de figurinos e criações inspiradas em períodos e temas culturais, mediante pesquisa e alinhamento de roteiro."
    },
    {
      "title": "Projetos de coautoria em espaços culturais",
      "description": "Criação, elaboração e produção artística em parceria com museus, centros culturais e espaços dedicados à cultura brasileira."
    },
    {
      "title": "Arte e participação do público",
      "description": "Pontos de encontro com personagens, observação artística e registros fotográficos quando autorizados."
    },
    {
      "title": "Criação e produção cultural em parceria",
      "description": "Desenvolvimento conjunto de projetos, com pesquisa de linguagem, caracterização, curadoria e planejamento técnico da intervenção."
    }
  ],
  "approachTitle": "Uma apresentação alinhada ao projeto cultural",
  "approach": [
    "A organização compartilha o tema, o perfil do público, o local e as datas previstas.",
    "A produção avalia acervo artístico, acessibilidade do espaço, tempo de caracterização e dinâmica da intervenção.",
    "São definidos personagens, duração, pausas, necessidades técnicas e orçamento para avaliação."
  ],
  "faq": [
    {
      "q": "As performances podem acontecer em espaços abertos?",
      "a": "Podem ser avaliadas conforme as condições de segurança, clima, acessibilidade e estrutura de apoio do evento."
    },
    {
      "q": "Os personagens podem dialogar com o tema de um festival?",
      "a": "Sim, a equipe pode estudar a adequação do repertório e das caracterizações existentes. Novas criações dependem de viabilidade e orçamento."
    },
    {
      "q": "O site mostra apresentações em festivais específicos?",
      "a": "As fotografias exibidas representam o repertório artístico da empresa; não devem ser interpretadas como comprovação de contratação por um evento público específico."
    }
  ],
  "related": [
    {
      "title": "Eventos públicos",
      "href": "/eventos-publicos"
    },
    {
      "title": "Campanhas institucionais",
      "href": "/campanhas-institucionais"
    },
    {
      "title": "Personagens para eventos",
      "href": "/personagens-para-eventos"
    }
  ],
  "leadMessage": "Olá! Gostaria de apresentar um projeto cultural e solicitar uma proposta de intervenção artística. Instituição/produtora: ___, cidade: ___, data: ___, público: ___."
};

export const metadata: Metadata = {
  title: "Estátuas Vivas para Eventos Culturais | Estátua Viva Produções",
  description: "Projetos de coautoria cultural e estátuas vivas para museus, exposições e espaços da cultura brasileira. Conheça o acervo e possibilidades de produção artística.",
  alternates: { canonical: `${SITE_URL}/eventos-culturais` },
  openGraph: {
    title: "Estátuas Vivas para Eventos Culturais | Estátua Viva Produções",
    description: "Projetos de coautoria cultural e estátuas vivas para museus, exposições e espaços da cultura brasileira. Conheça o acervo e possibilidades de produção artística.",
    url: `${SITE_URL}/eventos-culturais`,
    type: 'website',
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 }],
  },
};
export default function Page() { return <InstitutionalLanding data={data}/>; }
