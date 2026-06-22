import MuralHorizontal from "../MuralHorizontal";

const bemVindoItems = [
  {
    title: "Sobre mim",
    text: "Aqui entra um texto breve apresentando quem sou, minha trajetória, minha relação com a arte, a fotografia e a criação visual.",
    image: "/retratos/1.jpeg",
    orientation: "portrait" as const,
  },
  {
    title: "Meu caminho",
    text: "Um espaço para contar de onde venho, o que me inspira e como minha produção foi se formando ao longo do tempo.",
    image: "/retratos/2.webp",
    orientation: "portrait" as const,
  },
  {
    title: "Processo criativo",
    text: "Espaço para imagem de bastidor, câmera, trabalho, rua ou criação.",
    image: "/retratos/3.webp",
    orientation: "landscape" as const,
  },
  {
    title: "Contato",
    text: "Aqui entram WhatsApp, Instagram, e-mail, LinkedIn ou outros caminhos para acompanhar meu trabalho e falar comigo.",
    image: "/retratos/4.webp",
    orientation: "square" as const,
  },
];

export default function BemVindoCard() {
  return (
    <MuralHorizontal
      title="Bem-vindo ao meu portifólio"
      intro="Um espaço para conhecer meu percurso, minhas ideias e os caminhos que atravessam minha criação."
      items={bemVindoItems}
    />
  );
}