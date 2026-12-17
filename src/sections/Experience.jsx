import { ArrowUpRight, BriefcaseBusiness, CalendarDays } from 'lucide-react'
import { profile } from '../data/profile.js'

const experiences = [
  {
    title: 'Software Engineer',
    period: 'January 2024 – Present',
    focus: 'Backend to full-stack development',
    summary: 'Developing and maintaining web applications, initially focusing on backend engineering and gradually expanding into full-stack development.',
    responsibilities: [
      'Develop and maintain REST APIs using Python, Django, and Django REST Framework.',
      'Implement business logic, database operations, authentication, and role-based access control.',
      'Work with PostgreSQL and optimize database queries for better application performance.',
      'Initially focused primarily on backend development, with basic frontend integration.',
      'Since January 2026, expanded responsibilities to full-stack development, building interactive and reusable interfaces using React.js.',
      'Integrate frontend components with backend APIs and develop end-to-end application features.',
      'Collaborate with the engineering team using Git, GitHub, and GitHub Actions.',
    ],
  },
  {
    title: 'Trainee Software Engineer',
    period: '2023 – December 2023',
    focus: 'Backend engineering',
    summary: 'Started my professional journey with a focus on backend development.',
    responsibilities: [
      'Developed REST APIs using Python, Django and Django REST Framework.',
      'Implemented backend business logic and PostgreSQL database operations.',
      'Worked on authentication and role-based access control.',
      'Gained practical experience in backend application development and API integration.',
    ],
  },
]

function Experience() {
  return (
    <section className="content-section experience-section section-anchor" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <div className="section-heading reveal">
          <p className="eyebrow"><span className="section-index">03</span> Experience</p>
          <h2 id="experience-title">Experience built <span>in the work.</span></h2>
        </div>
        <div className="timeline">
          {experiences.map((experience) => (
            <article className="experience-card reveal" key={experience.title}>
              <div className="timeline-marker" aria-hidden="true"><span /></div>
              <div className="experience-card-top">
                <div className="company-monogram" aria-hidden="true">BB</div>
                <div className="experience-heading">
                  <p className="eyebrow">Professional experience</p>
                  <h3>{experience.title}</h3>
                  <p className="company-name">{profile.company}</p>
                </div>
                <div className="experience-duration">
                  <span><CalendarDays size={15} /> {experience.period}</span>
                  <span><BriefcaseBusiness size={15} /> {experience.focus}</span>
                </div>
              </div>
              <div className="experience-divider" />
              <p className="experience-summary">{experience.summary}</p>
              <ul className="responsibility-list">
                {experience.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
              </ul>
              {experience.title === 'Software Engineer' && (
                <a className="text-link experience-link" href="#contact">Discuss my experience <ArrowUpRight size={16} /></a>
              )}
            </article>
          ))}
        </div>
        <p className="experience-disclaimer">Role details are a summary; add project-specific outcomes when you are ready to share them.</p>
      </div>
    </section>
  )
}

export default Experience
