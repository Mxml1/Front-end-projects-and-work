import Image from 'next/image';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <h2 className={styles.subtitle}>Hello World, I'm</h2>
          <h1 className={styles.title}>
            <span className="text-gradient">John Doe</span>
          </h1>
          <h3 className={styles.role}>Full-Stack Developer</h3>
          <p className={styles.description}>
            I build interactive, responsive, and visually stunning web applications. 
            Transforming ideas into elegant code with a touch of cyberpunk aesthetic.
          </p>
          <div className={styles.cta}>
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#about" className="btn btn-secondary">About Me</a>
          </div>
        </div>
        <div className={styles.heroImageWrapper}>
          <div className={styles.imageGlow}></div>
          <Image 
            src="/avatar.png" 
            alt="Developer Avatar" 
            width={400} 
            height={400} 
            className={styles.avatar} 
            priority
          />
        </div>
      </div>
    </section>
  );
}
