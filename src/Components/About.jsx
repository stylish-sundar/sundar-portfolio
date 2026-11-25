const skills = ["React", "JavaScript", "HTML & CSS", "Responsive design", "Git"];

function About() {
  return (
    <section className="about-section section-shell section-divider" id="about">
      <div className="section-heading">
        <p className="eyebrow">01 / A bit about me</p>
        <h2>Good work starts with <span>curiosity.</span></h2>
      </div>

      <div className="about-content">
        <p className="about-lead">
          I&apos;m a developer who cares about the details — from the first
          sketch to the final interaction.
        </p>
        <div className="about-detail">
          <p>
            I enjoy building clean, accessible interfaces and learning how
            thoughtful design and dependable code come together. I&apos;m
            always exploring new ways to make digital experiences feel
            intuitive and welcoming.
          </p>
          <div className="skill-list" aria-label="Skills">
            {skills.map((skill) => (
              <span className="skill-tag" key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
