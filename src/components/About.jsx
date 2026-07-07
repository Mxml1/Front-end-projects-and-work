import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={`container`}>
        <h2 className="section-title" style={{ textAlign: 'center', fontSize: '3rem' }}>
          <span className="text-gradient">About Me</span>
        </h2>
        <div className={`glass-panel ${styles.aboutCard}`}>
          <p className={styles.aboutText}>
            Hi, I'm a passionate developer with a strong focus on building scalable and beautiful web applications. 
            I bridge the gap between design and engineering, combining my technical skills with an eye for 
            aesthetics to create products that not only work flawlessly but also look stunning.
          </p>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <h3 className="glow-cyan">8+</h3>
              <p>Years Experience</p>
            </div>
            <div className={styles.statItem}>
              <h3 className="glow-magenta">50+</h3>
              <p>Projects Completed</p>
            </div>
            <div className={styles.statItem}>
              <h3 className="glow-cyan">100%</h3>
              <p>Client Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
