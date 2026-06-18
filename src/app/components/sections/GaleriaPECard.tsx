import MuralHorizontal from "../MuralHorizontal";

const galeriaPEItems = [
  {
    type: "text" as const,
    title: "Galeria Pernambuco",
    text: "Um recorte visual de Pernambuco através das minhas lentes, reunindo cultura, paisagens, arquitetura e pessoas.",
  },
  {
    type: "image" as const,
    title: "Olinda",
    text: "Espaço para fotografia feita em Olinda.",
    image: "/public/galeria-pe/foto-1.jpg",
  },
  {
    type: "text" as const,
    title: "Território e memória",
    text: "Um espaço para falar sobre a relação entre fotografia, cidade, rua, cultura popular e memória local.",
  },
  {
    type: "image" as const,
    title: "Rua e cultura",
    text: "Espaço para imagem de rua, carnaval, casario, praia ou cotidiano pernambucano.",
    image: "/public/galeria-pe/foto-2.jpg",
  },
  {
    type: "image" as const,
    title: "Paisagem pernambucana",
    text: "Espaço para mais um registro visual de Pernambuco.",
    image: "/public/galeria-pe/foto-3.jpg",
  },
  {
    type: "text" as const,
    title: "Pernambuco em imagem",
    text: "Aqui pode entrar um fechamento poético sobre o olhar fotográfico aplicado ao território pernambucano.",
  },
];

export default function GaleriaPECard() {
  return (
    <MuralHorizontal
      title="Galeria Pernambuco"
      intro="Uma travessia visual por imagens, lugares e memórias de Pernambuco."
      items={galeriaPEItems}
    />
  );
}