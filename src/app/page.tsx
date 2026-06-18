"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

import HeroBrug from "./components/HeroBrug";
import LetterPanel from "./components/LetterPanel";
import WhatsAppButton from "./components/WhatsAppButton";

export type LetterKey = "B" | "R" | "U" | "G";

export const sections = {
  B: {
    title: "Bem-vindo ao meu site",
    color: "#ff3131",
  },
  R: {
    title: "Registros do meu olhar fotográfico",
    color: "#1e90ff",
  },
  U: {
    title: "Universo colorido",
    color: "#ffd43b",
  },
  G: {
    title: "Galeria Pernambuco",
    color: "#2ecc71",
  },
};

const letters: LetterKey[] = ["B", "R", "U", "G"];

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  const [activeLetter, setActiveLetter] = useState<LetterKey>("B");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  function openSection(letter: LetterKey) {
    setActiveLetter(letter);
    setIsOpen(true);
  }

  function closeSection() {
    setIsOpen(false);
  }

  return (
    <main className={styles.page}>
      {showIntro && (
        <div className="intro-screen">
          <div className="loader">
            <div className="loader-square"></div>
            <div className="loader-square"></div>
            <div className="loader-square"></div>
            <div className="loader-square"></div>
          </div>
        </div>
      )}

      <div
        className={`${styles.siteContent} ${
          showIntro ? styles.siteHidden : styles.siteVisible
        }`}
      >
        <WhatsAppButton />

        <span
          className={`${styles.floatingLetter} ${
            isOpen ? styles.floatingLetterOpen : ""
          }`}
          style={{
            color: sections[activeLetter].color,
            ["--letter-index" as string]: letters.indexOf(activeLetter),
          }}
        >
          {activeLetter}
        </span>

        <div className={styles.viewport}>
          <div
            className={`${styles.slider} ${isOpen ? styles.sliderOpen : ""}`}
          >
            <HeroBrug
              onSelectLetter={openSection}
              activeLetter={activeLetter}
              isOpen={isOpen}
            />

            <LetterPanel activeLetter={activeLetter} onClose={closeSection} />
          </div>
        </div>
      </div>
    </main>
  );
}