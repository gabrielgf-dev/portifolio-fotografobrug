import styles from "../page.module.css";
import { LetterKey, sections } from "../page";

import BemVindoCard from "./sections/BemVindoCard";
import RegistrosCard from "./sections/RegistrosCard";
import UniversoCard from "./sections/UniversoCard";
import GaleriaPECard from "./sections/GaleriaPECard";

type LetterPanelProps = {
  activeLetter: LetterKey;
  onClose: () => void;
};

export default function LetterPanel({
  activeLetter,
  onClose,
}: LetterPanelProps) {
  const activeSection = sections[activeLetter];

  return (
    <section
      className={`${styles.panel} ${styles.panelGallery}`}
      style={{
        backgroundColor: activeSection.color,
      }}
    >
      <button className={styles.closeButton} onClick={onClose}>
        voltar
      </button>

      <div className={`${styles.cardContent} ${styles.cardContentGallery}`}>
        {activeLetter === "B" && <BemVindoCard />}
        {activeLetter === "R" && <RegistrosCard />}
        {activeLetter === "U" && <UniversoCard />}
        {activeLetter === "G" && <GaleriaPECard />}
      </div>
    </section>
  );
}