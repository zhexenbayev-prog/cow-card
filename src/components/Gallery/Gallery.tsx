import { cow } from '../../data/cow';
import styles from './Gallery.module.css';

export function Gallery() {
  return (
    <section id="gallery" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Galerie</h2>
        <div className={styles.grid}>
          {cow.photos.map((photo, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.imagePlaceholder}>
                <span className={styles.emoji}>📷</span>
              </div>
              <p className={styles.alt}>{photo.alt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
