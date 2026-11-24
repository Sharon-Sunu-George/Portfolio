import { education } from '../data/portfolioData'

export function ToolkitSection() {
  const categories = [
    {
      title: 'Languages',
      items: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'C', 'C++'],
    },
    {
      title: 'Frontend',
      items: ['React', 'Next.js concepts', 'HTML5 & Modern CSS', 'Tailwind CSS'],
    },
    {
      title: 'Backend & Cloud',
      items: ['Firebase Firestore', 'Node.js basics', 'RESTful API Design'],
    },
    {
      title: 'Tools & Systems',
      items: ['Git & GitHub', 'VS Code', 'Linux basics', 'Data Structures'],
    },
  ]

  return (
    <section id="toolkit" className="section-container content-section">
      <div className="section-head">
        <span className="eyebrow">03 / TOOLKIT</span>
        <h2>
          Technologies in my<br />
          <em>current orbit.</em>
        </h2>
      </div>

      <div className="toolkit-grid">
        {categories.map((cat) => (
          <div key={cat.title} className="toolkit-col">
            <h3>{cat.title}</h3>
            <ul>
              {cat.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Education Banner */}
      <div id="education" className="education-banner">
        <div className="edu-badge">
          <span>ISE</span>
        </div>
        <div>
          <h3 className="edu-title">{education.institution}</h3>
          <p className="edu-subtitle">{education.degree}</p>
        </div>
        <span className="edu-location">{education.location}</span>
      </div>
    </section>
  )
}
