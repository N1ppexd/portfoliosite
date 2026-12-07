

function Experience({ experience }) {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <dl>
        {experience.map(({ name, role, description }) => (
          <div key={name}>
            <dt className="experience-term">
              {name}
              {role && <span className="experience-role">{role}</span>}
            </dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default Experience
