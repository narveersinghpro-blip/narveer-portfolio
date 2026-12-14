import { Code2, Mail } from 'lucide-react'

function Contact() {
  return (
    <section
      className="portfolio-section content-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">GET IN TOUCH</p>
          <h2 className="section-title" id="contact-title">
            Contact
          </h2>
          <p className="contact-intro">
            For professional enquiries, you can reach me by email or connect
            through my profiles.
          </p>
        </div>
        <div className="contact-links">
          <a className="contact-link contact-email" href="mailto:narveer.singh.pro@gmail.com">
            <Mail aria-hidden="true" size={20} />
            <span>narveer.singh.pro@gmail.com</span>
          </a>
          <a
            className="contact-link"
            href="https://www.linkedin.com/in/narveer-singh-32a11742b/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Code2 aria-hidden="true" size={20} />
            <span>LinkedIn profile</span>
          </a>
          <a
            className="contact-link"
            href="https://github.com/narveersinghpro-blip"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Code2 aria-hidden="true" size={20} />
            <span>GitHub profile</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact