import { MapPin } from 'lucide-react'

function About() {
  return (
    <section
      className="portfolio-section content-section"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">PROFILE</p>
          <h2 className="section-title" id="about-title">
            About
          </h2>
        </div>
        <div className="about-copy">
          <p>
            I am a BCA student at Government College, Ateli (2024–2027), focused
            on Java full-stack development. I have hands-on experience building
            REST APIs with Spring Boot, Spring Data JPA, and relational
            databases.
          </p>
          <p>
            I am familiar with React, JavaScript, HTML, CSS, MySQL, PostgreSQL,
            and JWT-based authentication. I am interested in building
            maintainable, real-world web applications and improving my
            development skills through practical projects.
          </p>
          <p className="about-location">
            <MapPin aria-hidden="true" size={18} />
            Rewari, Haryana, India
          </p>
        </div>
      </div>
    </section>
  )
}

export default About