import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.text}>
          © {year} Farma «Pod Prahou». Všechna práva vyhrazena.
        </p>
        <p className={styles.text}>
          Vyrobeno s láskou ke kravám 🐄 | Praha, Česká republika
        </p>
      </div>
    </footer>
  );
}
