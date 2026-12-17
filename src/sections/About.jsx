import { ArrowUpRight } from 'lucide-react'

function About() {
  return (
    <section className="content-section section-anchor" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="section-heading reveal">
          <p className="eyebrow"><span className="section-index">01</span> A little about me</p>
          <h2 id="about-title">Engineering reliable systems.<br /><span>Designing for people.</span></h2>
        </div>
        <div className="about-grid">
          <div className="about-copy reveal">
            <p className="about-lead">
              <strong>
                I&apos;m a Software Engineer with 4 years of experience, building backend applications
                and REST APIs, while expanding my expertise into full-stack development.
              </strong>
            </p>
            <p>
              My core expertise is in Python, Django, and Django REST Framework. I work on developing
              business logic, managing PostgreSQL databases, implementing authentication and
              role-based access control, and improving application performance through query
              optimization. I also develop interactive and reusable user interfaces using React.js.
            </p>
            <p>
              I value clear communication, collaborative problem-solving, and building reliable
              software that performs well in production.
            </p>
            <p>
              I&apos;m interested in opportunities as a <strong>Python Backend Developer</strong> or{' '}
              <strong>Python Full Stack Developer</strong>, where I can contribute to building scalable
              applications and continue growing as an engineer.
            </p>
            <a className="text-link" href="#contact">Let&apos;s connect <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
