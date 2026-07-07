import styles from './Projects.module.css';

export default function Projects() {
  const projects = [
    {
      title: 'Neon E-Commerce',
      description: 'A full-stack e-commerce platform with a futuristic neon theme. Built with Next.js, Stripe, and PostgreSQL.',
      tech: ['Next.js', 'PostgreSQL', 'Stripe'],
      link: '#'
    },
    {
      title: 'Cyber Dashboard',
      description: 'Real-time analytics dashboard with dark mode and glassmorphism. Uses WebSockets for live data updates.',
      tech: ['React', 'Node.js', 'Socket.io'],
      link: '#'
    },
    {
      title: 'AI Image Generator',
      description: 'A wrapper around DALL-E API to generate cyberpunk avatars, allowing users to save and share.',
      tech: ['Next.js', 'OpenAI', 'Tailwind'],
      link: '#'
    }
  ];

  return (
    <section className={styles.projects} id="projects">
      <div className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '3rem' }}>
          <span className="text-gradient">Featured Projects</span>
        </h2>
        <div className={styles.projectGrid}>
          {projects.map((project, index) => (
            <div key={index} className={`glass-panel ${styles.projectCard}`}>
              <div className={styles.projectImagePlaceholder}>
                <span className="glow-magenta">Project Image</span>
              </div>
              <div className={styles.projectContent}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className={styles.techStack}>
                  {project.tech.map((tech, i) => (
                    <span key={i} className={styles.techBadge}>{tech}</span>
                  ))}
                </div>
                <a href={project.link} className="btn btn-primary">View Demo</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
