import { GraduationCap } from 'lucide-react'

const education = [
  { level: 'Postgraduate', degree: 'Master of Computer Applications (MCA)', institution: 'Vignan University' },
  { level: 'Undergraduate', degree: 'Bachelor of Computer Applications (BCA)', institution: 'PES Institute of Advanced Management Studies' },
]

function Education() {
  return (
    <section className="content-section section-anchor" id="education" aria-labelledby="education-title">
      <div className="container">
        <div className="section-heading reveal">
          <p className="eyebrow"><span className="section-index">05</span> Academic background</p>
          <h2 id="education-title">Education that shaped <span>my path.</span></h2>
        </div>
        <div className="education-panel reveal">
          <div className="panel-title">
            <span className="panel-icon"><GraduationCap size={19} /></span>
            <div><p className="eyebrow">Education</p><h3>Academic qualifications</h3></div>
          </div>
          <div className="education-list">
            {education.map((item, index) => (
              <article className="education-item" key={item.degree}>
                <div>
                  <span className="education-number">0{index + 1} · {item.level}</span>
                  <h4>{item.degree}</h4>
                  <p>{item.institution}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="education-note">Curiosity is a career-long qualification.</p>
        </div>
      </div>
    </section>
  )
}

export default Education
