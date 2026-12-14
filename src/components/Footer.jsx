import { BriefcaseBusiness, Code2, Mail } from 'lucide-react'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-identity">
        <p className="footer-name">Narveer Singh</p>
        <p className="footer-role">Java Full Stack Developer</p>
      </div>
      <nav className="footer-links" aria-label="Social profiles and email">
        <a
          href="https://github.com/narveersinghpro-blip"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          title="GitHub profile"
        >
          <Code2 aria-hidden="true" size={18} />
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/narveer-singh-32a11742b/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          title="LinkedIn profile"
        >
          <BriefcaseBusiness aria-hidden="true" size={18} />
          LinkedIn
        </a>
        <a
          href="mailto:narveer.singh.pro@gmail.com"
          aria-label="Email Narveer Singh"
          title="Email Narveer Singh"
        >
          <Mail aria-hidden="true" size={18} />
          Email
        </a>
      </nav>
      <p className="footer-copyright">
        © {currentYear} Narveer Singh
      </p>
    </footer>
  )
}

export default Footer