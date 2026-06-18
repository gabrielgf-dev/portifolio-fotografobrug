import styles from "../page.module.css";

export default function WhatsAppButton() {
  return (
    <a
      className={styles.whatsappButton}
      href="https://wa.me/5581999999999"
      target="_blank"
      rel="noopener noreferrer"
    >
      WhatsApp
    </a>
  );
}