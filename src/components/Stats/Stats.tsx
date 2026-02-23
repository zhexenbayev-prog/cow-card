import { cow } from '../../data/cow';
import styles from './Stats.module.css';

export function Stats() {
  const stats = [
    { label: 'Věk', value: `${cow.age} roky` },
    { label: 'Váha', value: cow.weight },
    { label: 'Mléko denně', value: cow.milkPerDay },
  ];

  return (
    <section id="stats" className={styles.stats}>
      <div className={styles.container}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <span className={styles.value}>{stat.value}</span>
            <span className={styles.label}>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
