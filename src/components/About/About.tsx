import { cow } from '../../data/cow';
import styles from './About.module.css';

export function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>O krávě</h2>
        <div className={styles.grid}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Plemeno</h3>
            <p className={styles.cardValue}>{cow.breed}</p>
          </div>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Místo života</h3>
            <p className={styles.cardValue}>{cow.location}</p>
          </div>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Charakter</h3>
            <p className={styles.cardValue}>{cow.personality.join(', ')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
