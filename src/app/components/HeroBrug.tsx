import styles from "../page.module.css";
import { LetterKey, sections } from "../page";

type HeroBrugProps = {
  onSelectLetter: (letter: LetterKey) => void;
  activeLetter: LetterKey;
  isOpen: boolean;
};

export default function HeroBrug({
  onSelectLetter,
  activeLetter,
  isOpen,
}: HeroBrugProps) {
  return (
    <section className={styles.hero}>
      <p className={styles.subtitle}>portfólio artístico</p>

      <div className={styles.logoWord}>
        {(Object.keys(sections) as LetterKey[]).map((letter) => (
          <button
            key={letter}
            className={`${styles.letterButton} ${
              isOpen && activeLetter === letter ? styles.hiddenLetter : ""
            }`}
            style={{
              color: sections[letter].color,
            }}
            onClick={() => onSelectLetter(letter)}
          >
            {letter}
          </button>
        ))}
      </div>

      <p className={styles.hint}>toque em uma letra para entrar</p>
    </section>
  );
}