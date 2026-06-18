import styles from "../page.module.css";

type MuralItem = {
  title: string;
  text: string;
  image?: string;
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
        {items.map((item, index) => (
          <article key={index} className={styles.muralPiece}>
            <div className={styles.muralPhotoArea}>
              {item.image ? (
                <img src={item.image} alt={item.title} />
              ) : (
                <span>espaço para imagem</span>
              )}
            </div>

            <div className={styles.muralTextArea}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}