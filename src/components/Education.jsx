import { GraduationCap } from 'lucide-react'

function Education() {
  return (
    <section
      className="portfolio-section content-section"
      id="education"
      aria-labelledby="education-title"
    >
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">EDUCATION</p>
          <h2 className="section-title" id="education-title">
            Education
          </h2>
        </div>
        <article className="education-card">
          <span className="education-icon" aria-hidden="true">
            <GraduationCap size={24} />
          </span>
          <div>
            <h3>Bachelor of Computer Applications (BCA)</h3>
            <p>Government College, Ateli, Mahendragarh, Haryana</p>
          </div>
          <p className="education-duration">2024–2027 · Expected</p>
        </article>
      </div>
    </section>
  )
}

export default Education