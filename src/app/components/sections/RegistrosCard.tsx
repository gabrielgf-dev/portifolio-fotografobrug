import MuralHorizontal from "../MuralHorizontal";

const registrosItems = [
  {
    type: "text" as const,
    title: "Primeiro olhar",
    text: "Uma caminhada visual por cenas, detalhes, cores e encontros que atravessam meu jeito de observar o mundo.",
  },
  {
    type: "image" as const,
    title: "Ensaio urbano",
    text: "Luz, rua e movimento em uma composição fotográfica.",
    image: "/public/registros/foto-1.jpg",
  },
  {
    type: "text" as const,
    title: "Entre o instante e a memória",
    text: "Fotografar, para mim, é perceber o que muitas vezes passa despercebido: uma sombra, uma textura, uma presença, uma cidade respirando.",
  },
  {
    type: "image" as const,
    title: "Retratos e presença",
    text: "Pessoas, expressões e narrativas capturadas em imagem.",
    image: "/public/registros/foto-2.jpg",
  },
  {
    type: "image" as const,
    title: "Detalhes do cotidiano",
    text: "Pequenos recortes que contam histórias.",
    image: "/public/registros/foto-3.jpg",
  },
  {
    type: "text" as const,
    title: "Olhar em movimento",
    text: "Esta galeria reúne experimentos visuais, fotografias autorais e projetos que nascem do encontro entre sensibilidade, cidade e identidade.",
  },
];

export default function RegistrosCard() {
  return (
    <MuralHorizontal
      title="Registros do meu olhar fotográfico"
      intro="Uma sequência de fotografias, textos e espaços visuais para apresentar meu olhar autoral."
      items={registrosItems}
    />
  );
}