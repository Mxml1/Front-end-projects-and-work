import styles from './Experience.module.css';

export default function Experience() {
  const experiences = [
    {
      role: 'Senior Full-Stack Engineer',
      company: 'Tech Innovators Inc.',
      duration: '2022 - Present',
      description: 'Led the development of a high-performance web application serving 1M+ users. Architected the transition to Next.js.'
    },
    {
      role: 'Frontend Developer',
      company: 'Creative Agency',
      duration: '2020 - 2022',
      description: 'Built award-winning interactive websites for clients. Specialized in complex animations and responsive design.'
    },
    {
      role: 'Junior Web Developer',
      company: 'Startup Hub',
      duration: '2018 - 2020',
      description: 'Developed and maintained the company website, improving load times by 40%. Worked closely with the design team.'
    }
  ];

  return (
    <section className={styles.experience} id="experience">
      <div className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '3rem' }}>
          <span className="text-gradient">Work Experience</span>
        </h2>
        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <div key={index} className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={`glass-panel ${styles.timelineContent}`}>
                <div className={styles.timelineHeader}>
                  <h3>{exp.role}</h3>
                  <span className={styles.duration}>{exp.duration}</span>
                </div>
                <h4 className="glow-cyan">{exp.company}</h4>
                <p>{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
