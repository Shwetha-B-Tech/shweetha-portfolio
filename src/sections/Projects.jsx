import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'

function Projects() {
  return (
    <section className="content-section projects-section section-anchor" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-heading section-heading-row reveal">
          <div>
            <p className="eyebrow"><span className="section-index">04</span> Selected work</p>
            <h2 id="projects-title">Ideas taking <span>shape.</span></h2>
          </div>
          <p className="section-aside">A selection of product concepts spanning operations, customer relationships and hiring.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className={`reveal project-reveal project-reveal-${index + 1}`} key={project.title}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
        <div className="projects-note">
          <span>These concepts are under development.</span>
          <a className="text-link" href="#contact">Ask about a project <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}

export default Projects
