import MuralHorizontal from "../MuralHorizontal";

const bemVindoItems = [
  {
    type: "text" as const,
    title: "Sobre mim",
    text: "Aqui entra um texto breve apresentando quem sou, minha trajetória, minha relação com a arte, a fotografia e a criação visual.",
  },

  {
  type: "image" as const,
  title: "Retrato",
  text: "Espaço para uma foto minha ou uma imagem de apresentação.",
  image: "/retratos/1.jpeg",
},

  {
    type: "text" as const,
    title: "Meu caminho",
    text: "Um espaço para contar de onde venho, o que me inspira e como minha produção foi se formando ao longo do tempo.",
  },

  {
    type: "image" as const,
    title: "Processo criativo",
    text: "Espaço para imagem de bastidor, câmera, trabalho, rua ou criação.",
    image: "/retratos/2.webp",
  },
  {
    type: "text" as const,
    title: "Contato",
    text: "Aqui entram WhatsApp, Instagram, e-mail, LinkedIn ou outros caminhos para acompanhar meu trabalho e falar comigo.",
  },
];

export default function BemVindoCard() {
  return (
    <MuralHorizontal
      title="Bem-vindo ao meu site"
      intro="Um espaço para conhecer minha trajetória, minhas ideias, meus contatos e os caminhos que atravessam minha criação."
      items={bemVindoItems}
    />
  );
}