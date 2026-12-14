const skillGroups = [
  {
    title: 'Languages',
    skills: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    title: 'Backend Development',
    skills: [
      'Spring Boot',
      'REST APIs',
      'Spring Data JPA',
      'Hibernate/JPA',
      'Basic Spring Security',
      'JWT',
      'BCrypt',
    ],
  },
  {
    title: 'Frontend Development',
    skills: ['React', 'HTML5', 'CSS3', 'Vite', 'Fetch API'],
  },
  {
    title: 'Databases',
    skills: ['MySQL', 'PostgreSQL'],
  },
  {
    title: 'Cloud',
    skills: ['AWS'],
  },
  {
    title: 'Developer Tools',
    skills: ['IntelliJ IDEA', 'VS Code', 'Postman', 'Git', 'GitHub', 'Maven'],
  },
]

function Skills() {
  return (
    <section
      className="portfolio-section content-section"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">TOOLKIT</p>
          <h2 className="section-title" id="skills-title">
            Technical skills
          </h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map(({ title, skills }) => (
            <article className="skill-card" key={title}>
              <h3>{title}</h3>
              <ul className="skill-tags">
                {skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills