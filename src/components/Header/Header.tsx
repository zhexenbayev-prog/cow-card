import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="#" className={styles.logo}>🐄</a>
        <nav className={styles.nav}>
          <a href="#about" className={styles.link}>O krávě</a>
          <a href="#stats" className={styles.link}>Ukazatele</a>
          <a href="#gallery" className={styles.link}>Galerie</a>
          <a href="#contact" className={styles.link}>Kontakt</a>
        </nav>
      </div>
    </header>
  );
}
