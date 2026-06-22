import styles from "../page.module.css";

type MuralItem = {
  title: string;
  text: string;
  image?: string;
  orientation?: "landscape" | "portrait" | "square";
};

type MuralHorizontalProps = {
  title: string;
  intro: string;
  items: MuralItem[];
};

export default function MuralHorizontal({
  title,
  intro,
  items,
}: MuralHorizontalProps) {
  return (
    <div className={styles.muralSection}>
      <div className={styles.muralIntro}>
        <h1 className={styles.cardTitle}>{title}</h1>

        <p>{intro}</p>

        <span className={styles.muralHint}>role para o lado →</span>
      </div>

      <div className={styles.muralTrack}>
        {items.map((item, index) => {
          const isEven = index % 2 === 0;

          return (
            <div
              key={index}
              className={`${styles.muralGroup} ${
                isEven ? styles.muralGroupTop : styles.muralGroupBottom
              }`}
            >
              {isEven ? (
                <>
                  <TextBlock index={index} title={item.title} text={item.text} />
                  <ImageBlock item={item} />
                </>
              ) : (
                <>
                  <ImageBlock item={item} />
                  <TextBlock index={index} title={item.title} text={item.text} />
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

type TextBlockProps = {
  index: number;
  title: string;
  text: string;
};

function TextBlock({ index, title, text }: TextBlockProps) {
  return (
    <article className={styles.muralTextBlock}>
      <span>{String(index + 1).padStart(2, "0")}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </article>
  );
}

type ImageBlockProps = {
  item: MuralItem;
};

function ImageBlock({ item }: ImageBlockProps) {
  const orientationClass =
    item.orientation === "portrait"
      ? styles.muralImagePortrait
      : item.orientation === "square"
      ? styles.muralImageSquare
      : styles.muralImageLandscape;

  return (
    <div className={`${styles.muralImageBlock} ${orientationClass}`}>
      {item.image ? (
        <img src={item.image} alt={item.title} />
      ) : (
        <span>espaço para imagem</span>
      )}
    </div>
  );
}