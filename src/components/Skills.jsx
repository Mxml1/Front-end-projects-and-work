import styles from './Skills.module.css';

export default function Skills() {
  const skills = [
    { name: 'JavaScript (ES6+)', level: '90%' },
    { name: 'React / Next.js', level: '85%' },
    { name: 'Node.js / Express', level: '80%' },
    { name: 'CSS / SCSS', level: '95%' },
    { name: 'MongoDB / PostgreSQL', level: '75%' },
    { name: 'Git / CI/CD', level: '85%' },
  ];

  return (
    <section className={styles.skills} id="skills">
      <div className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '3rem' }}>
          <span className="text-gradient">Technical Arsenal</span>
        </h2>
        <div className={styles.skillsGrid}>
          {skills.map((skill, index) => (
            <div key={index} className={`glass-panel ${styles.skillCard}`}>
              <h4>{skill.name}</h4>
              <div className={styles.progressBar}>
                <div 
                  className={styles.progressFill} 
                  style={{ width: skill.level }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
