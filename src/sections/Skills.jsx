function Skills({ skillGroups }) {
  return (
    <div className="skill-groups">
      {skillGroups.map(({ title, skills }) => (
        <div className="skill-group" key={title}>
          <h3>{title}</h3>
          <ul className="skills-grid">
            {skills.map((skill) => (
              <li className="skill-card" key={skill}>
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default Skills
