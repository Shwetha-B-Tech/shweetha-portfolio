import { Blocks, Cloud, Code2, Database, GitBranch, Server } from 'lucide-react'

const categoryIcons = {
  Backend: Server,
  Frontend: Code2,
  Database,
  'Tools & DevOps': GitBranch,
  Cloud,
}

function SkillCard({ category, skills }) {
  const Icon = categoryIcons[category] || Blocks

  return (
    <article className="skill-card">
      <div className="skill-card-heading">
        <span className="skill-icon"><Icon size={19} aria-hidden="true" /></span>
        <h3>{category}</h3>
      </div>
      <ul className="skill-list">
        {skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
    </article>
  )
}

export default SkillCard
