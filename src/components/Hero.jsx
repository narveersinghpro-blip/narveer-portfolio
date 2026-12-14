import { ArrowRight, ArrowUpRight, Code2 } from 'lucide-react'

const technologies = ['Java', 'Spring Boot', 'PostgreSQL', 'React']

function Hero() {
  return (
    <section
      className="portfolio-section hero-section"
      id="home"
      aria-labelledby="home-title"
    >
      <div className="hero-copy">
        <p className="hero-eyebrow">
          <span className="status-dot" aria-hidden="true" />
          JAVA FULL STACK DEVELOPER
        </p>
        <h1 id="home-title">
          Narveer <span>Singh</span>
        </h1>
        <p className="hero-role">Java Full Stack Developer</p>
        <p className="hero-intro">
          Java Full Stack Developer focused on building real-world applications
          using Spring Boot and React.
        </p>

        <ul className="technology-list" aria-label="Technology highlights">
          {technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View Projects
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
          <a className="button button-secondary" href="#contact">
            Contact Me
            <ArrowRight aria-hidden="true" size={18} />
          </a>
          <a
            className="button button-secondary"
            href="/resume/Narveer_Singh_Resume.pdf"
            download="Narveer_Singh_Resume.pdf"
          >
            Download Resume
          </a>
        </div>
      </div>

      <div className="hero-art" aria-hidden="true">
        <div className="hero-art-orbit">
          <Code2 size={54} strokeWidth={1.2} />
        </div>
        <div className="hero-art-card">
          <span>JAVA</span>
          <span>SPRING</span>
          <span>SQL</span>
        </div>
      </div>
    </section>
  )
}

export default Hero