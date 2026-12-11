/* Import images */
import borrado from "../assets/Cards/picture/borrado.jpg"
import feira_de_artes from "../assets/Cards/picture/feira_de_artes.jpg"
import luz from "../assets/Cards/picture/luz.jpg"
import museu from "../assets/Cards/picture/museu.jpg"
import museu2 from "../assets/Cards/picture/museu2.jpg"
import quadros from "../assets/Cards/picture/quadros.jpg"
import riscado from "../assets/Cards/picture/riscado.jpg"
import verde from "../assets/Cards/picture/verde.jpg"
import sleepyernie from "../assets/test_carousel/sleepyernie.jpg"
import slipigirl from "../assets/test_carousel/slipigirl.jpg"
import dnsrmans from "../assets/test_carousel/dnsrmans.jpg"
import crmodoc from "../assets/test_carousel/crmodoc.jpg"
import bydrvr from "../assets/test_carousel/bydrvr.jpg"
import radwzrd from "../assets/test_carousel/radwzrd.jpg"
import grlas from "../assets/test_carousel/grlas.jpg"
import ancintciv from "../assets/test_carousel/ancintciv.jpg"


/* Interface */
export interface CardPictureItem {
  id: string;
  url_cover: string;
  name: string;
  tags: string[];
  year: string;
  pieces: string[]; 
  title: string;
  text: string;
  author: string[];
}


// Mock repository
export const card_picture: CardPictureItem[] = [
  {
    id: "picture-1",
    url_cover: borrado,
    name: "Feira de Tecidos",
    tags: ["Paisagem", "Natureza"],
    year: "2025-06-15",
    pieces: [bydrvr],
    title: "Feira de Tecidos: Sentir no tato as memórias de outras vidas",
    text: "No dia a dia, as pessoas se afastam de suas origen e se tornam indiferentes com a história a sua votla diante da pressão do cotidiano, a Feira de Tecidos é um projeto focado em trazer de volta as pessoas perdidas em suas rotinas ao mundo da arte e da celebração de diversas culturas por meio da exibição feita pelo grupo de alunos, que achou por meio de tecidos a forma mais unica conquistar e conversar com o público.",
    author: ["José Silva", "Vitor Soller"],
  },
  {
    id: "picture-2",
    url_cover: feira_de_artes,
    name: "Cidade de Noite",
    tags: ["Urbano", "Fotografia"],
    year: "2026-01-10",
    pieces: [crmodoc],  
    title: "Cidade de Noite",
    text: "A cidade de noite é um cenário vibrante e dinâmico, onde a luz e a sombra se entrelaçam para criar uma atmosfera única. Este projeto explora a essência da vida urbana através de retratos que capturam a essência da cidade em suas horas mais intensas.",
    author: ["José Silva", "Vitor Soller"],
  },
  {
    id: "picture-3",
    url_cover: luz,
    name: "Montanhas Nevadas",
    tags: ["Paisagem", "Inverno"],
    year: "2024-12-25",
    pieces: [sleepyernie, dnsrmans, crmodoc, bydrvr, ancintciv, grlas, slipigirl, radwzrd], 
    title: "Montanhas Nevadas",
    text: "As montanhas nevadas são um espetáculo da natureza, oferecendo vistas deslumbrantes e uma sensação de tranquilidade. Este projeto captura a beleza serena das montanhas cobertas de neve, destacando a majestade e a grandiosidade do inverno.",
    author: ["Vitor Soller", "Lucas Oliveira", "Gabriel Santos"],
  },
  {
    id: "picture-4",
    url_cover: museu,
    name: "Abstrato Moderno",
    tags: ["Abstrato", "Pintura"],
    year: "2025-03-20",
    pieces: [radwzrd],
    title: "Abstrato Moderno",
    text: "O Abstrato Moderno é uma expressão artística que desafia as convenções tradicionais da pintura. Este projeto explora formas, cores e texturas de maneira inovadora, convidando o espectador a interpretar e se conectar com a obra de uma forma pessoal e única.",
    author: ["José Silva", "Vitor Soller", "Lucas Oliveira", "Gabriel Santos"],
  },
  {
    id: "picture-5",
    url_cover: museu2,
    name: "O Abraço da Natureza",
    tags: ["Fotografia", "Retrato"],
    year: "2025-08-12",
    pieces: [grlas],
    title: "O Abraço da Natureza",
    text: "O Abraço da Natureza é um projeto fotográfico que captura momentos íntimos entre seres humanos e o ambiente natural. Através de retratos sensíveis, este trabalho busca transmitir a conexão profunda e o respeito que devemos ter pela natureza.",
    author: ["Vitor Soller", "Ana Clara", "Juliana Mendes", "Pedro Pedra", "José Silva"],
  },
  {
    id: "picture-6",
    url_cover: quadros,
    name: "Texturas de Rust",
    tags: ["Abstrato", "Conceitual"],
    year: "2026-02-04",
    pieces: [dnsrmans],
    title: "Texturas de Rust",
    text: "Texturas de Rust é um projeto que explora a beleza encontrada na deterioração e no desgaste. Através de fotografias e pinturas, este trabalho destaca as texturas únicas e os padrões que surgem com o tempo, celebrando a estética do envelhecimento e da imperfeição.",
    author: ["Vitor Soller", "Ana Clara", "Juliana Mendes", "Costa Felipe", "Petra"],
  },
  {
    id: "picture-7",
    url_cover: riscado,
    name: "O Guardião da Floresta",
    tags: ["Natureza", "Minimalista", "Juliana Mendes", "Costa Felipe"],
    year: "2024-10-30",
    pieces: [slipigirl],
    title: "O Guardião da Floresta",
    text: "O Guardião da Floresta é um projeto que busca sensibilizar o público sobre a importância da preservação ambiental. Através de ilustrações minimalistas e fotografias, este trabalho destaca a beleza e a fragilidade das florestas, incentivando a conscientização e a ação em prol do meio ambiente.",
    author: ["Maria Souza", "Vitor Soller", "Lucas Oliveira", "Beatriz Rocha"],
  },
  {
    id: "picture-8",
    url_cover: verde,
    name: "Caminho das Águas",
    tags: ["Paisagem", "Fotografia"],
    year: "2025-11-14",
    pieces: [ancintciv],
    title: "Caminho das Águas",
    text: "Caminho das Águas é um projeto fotográfico que explora a beleza e a diversidade dos cursos d'água ao redor do mundo. Através de imagens capturadas em diferentes regiões, este trabalho busca transmitir a importância da água para a vida e a necessidade de sua preservação.",
    author: ["Maria Souza", "Vitor Soller", "Ana Clara", "Beatriz Rocha", "Carlos Eduardo"],
  }
];

  