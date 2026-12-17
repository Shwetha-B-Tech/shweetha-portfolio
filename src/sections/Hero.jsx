import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import SocialIcon from '../components/SocialIcon.jsx'
import { profile } from '../data/profile.js'

function Hero() {
  return (
    <section className="hero-section section-anchor" id="home" aria-labelledby="hero-title">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy reveal">
        <p className="eyebrow hero-eyebrow">Software Engineer <span aria-hidden="true">|</span> 4 Years of Experience</p>
          <h1 id="hero-title">Hi, I&apos;m <span>Shweetha.</span></h1>
        <p className="hero-role">Python Full Stack Developer</p>
          <p className="hero-description">
          I build scalable web applications and robust REST APIs using Python, Django, Django REST
          Framework, and PostgreSQL, with React.js for creating interactive user interfaces.
          </p>
        <ul className="skill-list hero-tech-stack" aria-label="Core technologies">
          <li>Python</li>
          <li>Django</li>
          <li>PostgreSQL</li>
          <li>React.js</li>
        </ul>
          <div className="hero-location"><MapPin size={15} aria-hidden="true" /> Based in {profile.location}</div>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
            View Projects <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-outline" href="/resume.pdf" download>
            Download Resume <ArrowDownRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <span>Find me on</span>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <SocialIcon type="github" />
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <SocialIcon type="linkedin" />
            </a>
          </div>
        </div>

      </div>
      <div className="hero-bottom container">
        <span>SCROLL TO EXPLORE</span>
        <span className="hero-scroll-line" />
        <span>01 — 06</span>
      </div>
    </section>
  )
}

export default Hero
