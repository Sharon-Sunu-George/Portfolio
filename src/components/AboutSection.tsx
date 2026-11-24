export function AboutSection() {
  return (
    <section id="about" className="section-container content-section">
      <div className="section-head">
        <span className="eyebrow">01 / ABOUT ME</span>
        <h2>
          Curious by default,<br />
          <em>practical by design.</em>
        </h2>
      </div>

      <div className="about-grid">
        <div>
          <p className="about-lead">
            I’m interested in the space between a <em>promising idea</em> and a reliable, working piece of software.
          </p>
        </div>

        <div className="about-body space-y-4">
          <p>
            I am an Information Science and Engineering student at Acharya Institute of Technology in Bangalore. Rather than just memorizing syntax or passive theory, I find the greatest satisfaction in writing code that solves concrete problems.
          </p>
          <p>
            My current interests lie in software engineering, applied machine learning, and clean web development. I care deeply about craftsmanship: intuitive navigation, solid typographic hierarchy, and software tools that feel effortless to use.
          </p>
          <p>
            When I build, I focus on understanding underlying systems—how data flows, how state behaves, and what makes an interface truly clear for the person using it.
          </p>
        </div>
      </div>
    </section>
  )
}
