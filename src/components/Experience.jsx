function Experience() {
  return (
    <section
      className="portfolio-section content-section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">PROFESSIONAL EXPERIENCE</p>
          <h2 className="section-title" id="experience-title">
            Experience
          </h2>
        </div>
        <article className="experience-card">
          <div className="experience-card-heading">
            <div>
              <h3>Summer Intern</h3>
              <p className="experience-company">Zillionsoftech Pvt. Limited</p>
            </div>
            <p className="experience-duration">June 2026 – July 2026 · 6 weeks</p>
          </div>
          <ul className="experience-details">
            <li>
              Worked on a Hotel Booking Management System using Python, Tkinter,
              and MySQL.
            </li>
            <li>Implemented customer management and database operations.</li>
          </ul>
        </article>
      </div>
    </section>
  )
}

export default Experience