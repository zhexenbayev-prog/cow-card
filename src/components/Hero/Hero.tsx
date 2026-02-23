import { cow } from '../../data/cow';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.badge}>{cow.location}</span>
          <h1 className={styles.title}>
            {cow.name}
            <span className={styles.nickname}>"{cow.nickname}"</span>
          </h1>
          <p className={styles.breed}>{cow.breed}</p>
          <p className={styles.bio}>{cow.bio}</p>
          <div className={styles.tags}>
            {cow.personality.map((trait) => (
              <span key={trait} className={styles.tag}>{trait}</span>
            ))}
          </div>
        </div>
        <div className={styles.imageWrapper}>
          <div className={styles.imagePlaceholder}>
            <span className={styles.emoji}>🐄</span>
            <div className={styles.particles}>
              {[...Array(12)].map((_, i) => (
                <span key={i} className={styles.particle} style={{ '--i': i } as React.CSSProperties}>✨</span>
              ))}
            </div>
            <div className={styles.glow}></div>
            <div className={styles.ring}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
