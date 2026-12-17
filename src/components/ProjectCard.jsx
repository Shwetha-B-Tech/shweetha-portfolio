import { ArrowUpRight } from 'lucide-react'
import SocialIcon from './SocialIcon.jsx'

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image-wrap">
        <img className="project-image" src={project.image} alt={`${project.title} interface placeholder`} loading="lazy" />
        <span className="project-status"><span aria-hidden="true" /> In development</span>
      </div>
      <div className="project-content">
        <p className="project-type">{project.type}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="project-tags" aria-label="Technologies">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="project-actions">
          {project.githubUrl ? (
            <a className="project-link" href={project.githubUrl} target="_blank" rel="noreferrer">
              <SocialIcon type="github" size={16} /> GitHub
            </a>
          ) : (
            <button className="project-link" type="button" disabled title="Add a project repository URL before publishing">
              <SocialIcon type="github" size={16} /> GitHub pending
            </button>
          )}
          {project.liveUrl ? (
            <a className="project-link project-link-live" href={project.liveUrl} target="_blank" rel="noreferrer">
              Live demo <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : (
            <button className="project-link project-link-live" type="button" disabled title="Add a deployed project URL before publishing">
              Live demo pending <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
