import styles from "../page.module.css";

export default function IntroLoader() {
  return (
    <div className={styles.introOverlay}>
      <div className={styles.loader}>
        <div className={styles.loaderSquare}></div>
        <div className={styles.loaderSquare}></div>
        <div className={styles.loaderSquare}></div>
        <div className={styles.loaderSquare}></div>
      </div>
    </div>
  );
}