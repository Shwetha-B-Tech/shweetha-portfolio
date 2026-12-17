import { skillGroups } from '../data/skills.js'
import SkillCard from '../components/SkillCard.jsx'

function Skills() {
  return (
    <section className="content-section skills-section section-anchor" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-heading section-heading-row reveal">
          <div>
            <p className="eyebrow"><span className="section-index">02</span> Tools of the trade</p>
            <h2 id="skills-title">A practical, <span>versatile toolkit.</span></h2>
          </div>
          <p className="section-aside">Technologies I work with to build maintainable products from database to interface.</p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <div className={`reveal skill-reveal skill-reveal-${index + 1}`} key={group.category}>
              <SkillCard category={group.category} skills={group.skills} />
            </div>
          ))}
        </div>
        <div className="skills-footnote"><span className="status-dot" /> Focused on practical skills, continuous learning, and choosing the right tools to solve real-world problems.</div>
      </div>
    </section>
  )
}

export default Skills
