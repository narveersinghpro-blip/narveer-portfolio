import { Code2 } from 'lucide-react'

function Projects() {
  return (
    <section
      className="portfolio-section content-section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">SELECTED WORK</p>
          <h2 className="section-title" id="projects-title">
            Projects
          </h2>
        </div>
        <div className="projects-empty-state">
          <span className="projects-empty-icon" aria-hidden="true">
            <Code2 size={24} />
          </span>
          <p>I'm currently working on new projects. Exciting things are coming soon.</p>
        </div>
      </div>
    </section>
  )
}

export default Projects