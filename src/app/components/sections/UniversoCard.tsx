import MuralHorizontal from "../MuralHorizontal";

const universoItems = [
  {
    type: "text" as const,
    title: "Universo colorido",
    text: "Projetos, iniciativas e criações ligadas à diversidade, inclusão e comunidade LGBTQIA+.",
  },
  {
    type: "image" as const,
    title: "Projeto 01",
    text: "xxxxxxxxxxxxx xxx xxxxxx xxxxxx xxxx xxx xxxxxxxxxx xxx xxx xx xxxx xxx xxxx.",
    image: "/public/universo/foto-1.jpg",
  },
  {
    type: "text" as const,
    title: "Corpo, cor e presença",
    text: "Um espaço para falar sobre identidade, expressão, pertencimento e criação a partir de vivências diversas.",
  },
  {
    type: "image" as const,
    title: "Projeto 02",
    text: "Espaço para outro registro visual relacionado à comunidade LGBTQIA+.",
    image: "/public/universo/foto-2.jpg",
  },
  {
    type: "text" as const,
    title: "Diversidade em movimento",
    text: "Aqui pode entrar uma explicação sobre os objetivos desses projetos, seu impacto e sua relação com arte, comunidade e território.",
  },
];

export default function UniversoCard() {
  return (
    <MuralHorizontal
      title="Universo colorido"
      intro="Um mural dedicado a projetos, vivências e criações ligadas à diversidade, inclusão e comunidade LGBTQIA+."
      items={universoItems}
    />
  );
}