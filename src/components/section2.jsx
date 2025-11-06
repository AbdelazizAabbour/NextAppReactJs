import React from 'react';
import styles from './Section2.module.css';

function Section() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Nos Technologies de Pointe</h2>

        <div className={styles.techGrid}>
          {/* React JS */}
          <div className={`${styles.techCard} ${styles.fadeInUp}`} style={{ animationDelay: '0.1s' }}>
            <div className={styles.iconWrapper}>
              <span className={styles.reactIcon}>
                <img src="https://fonts.gstatic.com/s/i/materialiconsoutlined/flash_on/v11/24px.svg" alt="React" />
              </span>
            </div>
            <h3>React JS</h3>
            <p>Librairie JavaScript moderne pour créer des interfaces utilisateur dynamiques et réactives avec des composants réutilisables.</p>
          </div>

          {/* Laravel */}
          <div className={`${styles.techCard} ${styles.fadeInUp}`} style={{ animationDelay: '0.2s' }}>
            <div className={styles.iconWrapper}>
              <span className={styles.laravelIcon}>
                <img src="https://fonts.gstatic.com/s/i/materialiconsoutlined/build/v11/24px.svg" alt="Laravel" />
              </span>
            </div>
            <h3>Laravel</h3>
            <p>Framework PHP élégant et robuste offrant une syntaxe expressive et des outils puissants pour le développement web côté serveur.</p>
          </div>

          {/* MySQL */}
          <div className={`${styles.techCard} ${styles.fadeInUp}`} style={{ animationDelay: '0.3s' }}>
            <div className={styles.iconWrapper}>
              <span className={styles.mysqlIcon}>
                <img src="https://fonts.gstatic.com/s/i/materialiconsoutlined/storage/v11/24px.svg" alt="MySQL" />
              </span>
            </div>
            <h3>MySQL</h3>
            <p>Système de gestion de base de données relationnelle rapide, fiable et utilisé dans les applications web à grande échelle.</p>
          </div>

          {/* Node.js */}
          <div className={`${styles.techCard} ${styles.fadeInUp}`} style={{ animationDelay: '0.4s' }}>
            <div className={styles.iconWrapper}>
              <span className={styles.nodeIcon}>
                <img src="https://fonts.gstatic.com/s/i/materialiconsoutlined/arrow_forward/v11/24px.svg" alt="Node.js" />
              </span>
            </div>
            <h3>Node.js</h3>
            <p>Environnement d'exécution JavaScript côté serveur permettant des applications rapides et évolutives.</p>
          </div>

          {/* MongoDB */}
          <div className={`${styles.techCard} ${styles.fadeInUp}`} style={{ animationDelay: '0.5s' }}>
            <div className={styles.iconWrapper}>
              <span className={styles.mongoIcon}>
                <img src="https://fonts.gstatic.com/s/i/materialiconsoutlined/flash_on/v11/24px.svg" alt="MongoDB" />
              </span>
            </div>
            <h3>MongoDB</h3>
            <p>Base de données NoSQL flexible stockant les données au format JSON-like pour une évolutivité maximale.</p>
          </div>

          {/* Docker */}
          <div className={`${styles.techCard} ${styles.fadeInUp}`} style={{ animationDelay: '0.6s' }}>
            <div className={styles.iconWrapper}>
              <span className={styles.dockerIcon}>
                <img src="https://fonts.gstatic.com/s/i/materialiconsoutlined/widgets/v11/24px.svg" alt="Docker" />
              </span>
            </div>
            <h3>Docker</h3>
            <p>Plateforme de conteneurisation qui simplifie le déploiement et la gestion des applications dans des environnements isolés.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section;
