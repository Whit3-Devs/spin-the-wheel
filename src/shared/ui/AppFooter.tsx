import styles from './AppFooter.module.css'

const GITHUB_PROFILE_URL = 'https://github.com/Whit3-Devs'
const REPOSITORY_URL = 'https://github.com/Whit3-Devs/spin-the-wheel'

export function AppFooter() {
  return (
    <footer className={styles.footer}>
      <section className={styles.project}>
        <p className={styles.kicker}>Open source app</p>
        <p className={styles.title}>Spin the Wheel</p>
        <p className={styles.description}>
          Si esta ruleta te sirve, podés apoyar el proyecto dejando una estrella
          en GitHub.
        </p>
        <a
          className={styles.cta}
          href={REPOSITORY_URL}
          rel="noreferrer"
          target="_blank"
        >
          <span aria-hidden="true">⭐</span>
          Star this project on GitHub
        </a>
      </section>

      <nav className={styles.column} aria-label="Navegación del proyecto">
        <h3 className={styles.columnTitle}>Browse</h3>
        <a className={styles.link} href="#wheel-title">
          Home
        </a>
        <a className={styles.link} href="#wheel-options">
          Opciones
        </a>
        <a className={styles.link} href="#wheel-title">
          Ruleta
        </a>
      </nav>

      <nav className={styles.column} aria-label="Links open source">
        <h3 className={styles.columnTitle}>Open source</h3>
        <a
          className={styles.link}
          href={GITHUB_PROFILE_URL}
          rel="noreferrer"
          target="_blank"
        >
          Explore more Whit3-Devs projects
        </a>
        <a
          className={styles.link}
          href={REPOSITORY_URL}
          rel="noreferrer"
          target="_blank"
        >
          View repository
        </a>
      </nav>
    </footer>
  )
}
