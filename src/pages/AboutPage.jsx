/**
 * AboutPage  (route: "/about")
 *
 * Explains the research behind the ritual (WOOP + implementation intentions)
 * and gives a brief overview of the three themes.
 */

import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import styles from './AboutPage.module.css';

const SCIENCE = [
  {
    term: 'Mental Contrasting (WOOP)',
    author: 'Gabriele Oettingen',
    description:
      'Visualising both the desired outcome and the concrete obstacle that stands in the way dramatically increases follow-through — more so than positive visualisation alone.',
    map: ['The Mission', 'Victory Condition', 'The Villain'],
  },
  {
    term: 'Implementation Intentions',
    author: 'Peter Gollwitzer',
    description:
      '"If X happens, I will do Y." Pre-deciding your response to the most likely friction roughly doubles actual follow-through, because the if-then link is formed before you face the obstacle.',
    map: ['The Counter-Move'],
  },
  {
    term: 'Activation Energy Reduction',
    author: 'Behavioural science',
    description:
      'The strongest predictor of whether deep work starts is whether the first action is small and specific enough to require no decision-making. Removing the friction of "where do I begin" is the whole game.',
    map: ['First Move'],
  },
];

export default function AboutPage() {
  const { themeId, themes } = useTheme();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>About Focus Launch</h1>
        <p className={styles.lead}>
          A 90-second ritual built on three peer-reviewed frameworks for starting work
          that actually matters.
        </p>
      </header>

      {/* Science section */}
      <section className={styles.section} aria-labelledby="science-heading">
        <h2 id="science-heading" className={styles.sectionTitle}>The Science</h2>
        <div className={styles.cards}>
          {SCIENCE.map((s) => (
            <article key={s.term} className={styles.scienceCard}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>{s.term}</h3>
                <span className={styles.author}>{s.author}</span>
              </div>
              <p className={styles.cardDesc}>{s.description}</p>
              <div className={styles.mapRow}>
                <span className={styles.mapLabel}>Covers:</span>
                {s.map.map((m) => (
                  <span key={m} className={styles.mapTag}>{m}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Themes section */}
      <section className={styles.section} aria-labelledby="themes-heading">
        <h2 id="themes-heading" className={styles.sectionTitle}>The Themes</h2>
        <div className={styles.themeGrid}>
          {Object.values(themes).map((t) => (
            <div
              key={t.id}
              className={`${styles.themeCard} ${themeId === t.id ? styles.themeActive : ''}`}
            >
              <div className={`${styles.themePreview} ${styles[`preview_${t.id}`]}`} aria-hidden="true" />
              <div className={styles.themeInfo}>
                <span className={styles.themeName}>{t.label}</span>
                <span className={styles.themeDesc}>{t.description}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className={styles.cta}>
        <Link to="/" className={styles.ctaBtn}>
          Start your ritual →
        </Link>
      </div>
    </div>
  );
}
