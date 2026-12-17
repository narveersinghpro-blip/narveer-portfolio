import { Code2 } from 'lucide-react'

const projects = [
  {
    title: 'Library Management System',
    description:
      'A full-stack library management system designed to manage books, members, book issuance, returns, and library operations.',
    technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    repository:
      'https://github.com/narveersinghpro-blip/-library-management-system',
  },
  {
    title: 'Job Application Tracker',
    description:
      'A system to organize job applications, track application statuses, and manage interview schedules.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL'],
    repository:
      'https://github.com/narveersinghpro-blip/job-application-tracker',
  },
  {
    title: 'E-Commerce Backend System',
    description:
      'An e-commerce backend designed to manage products, shopping carts, orders, and inventory.',
    technologies: ['Java', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL'],
    repository:
      'https://github.com/narveersinghpro-blip/ecommerce-backend-system',
  },
  {
    title: 'Personal Finance Tracker',
    description:
      'A personal finance management application for tracking income, expenses, budgets, and financial summaries.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL'],
    repository:
      'https://github.com/narveersinghpro-blip/personal-finance-tracker',
  },
  {
    title: 'Banking Management System',
    description:
      'A banking application designed to manage accounts, deposits, withdrawals, transfers, and transaction history.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL'],
    repository:
      'https://github.com/narveersinghpro-blip/banking-management-system',
  },
]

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
        <div className="projects-grid">
          {projects.map(({ title, description, technologies, repository }) => (
            <article className="project-card" key={title}>
              <div className="project-card-heading">
                <h3>{title}</h3>
                <span className="project-status">Planned</span>
              </div>
              <p className="project-description">{description}</p>
              <ul className="skill-tags project-tech-list" aria-label={`${title} technologies`}>
                {technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              <a
                className="project-link"
                href={repository}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Code2 aria-hidden="true" size={18} />
                View on GitHub
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects