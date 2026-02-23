import { cow } from '../../data/cow';
import styles from './Contact.module.css';

export function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Kontakt</h2>
        <div className={styles.card}>
          <div className={styles.row}>
            <span className={styles.label}>Farma:</span>
            <span className={styles.value}>{cow.contact.farm}</span>
          </div>
          <div className={styles.row}>
            <span className={styles.label}>Telefon:</span>
            <a href={`tel:${cow.contact.phone}`} className={styles.value}>
              {cow.contact.phone}
            </a>
          </div>
          <div className={styles.row}>
            <span className={styles.label}>Email:</span>
            <a href={`mailto:${cow.contact.email}`} className={styles.value}>
              {cow.contact.email}
            </a>
          </div>
          <div className={styles.row}>
            <span className={styles.label}>Adresa:</span>
            <span className={styles.value}>{cow.contact.address}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
