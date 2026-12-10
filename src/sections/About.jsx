function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <h2 data-reveal id="about-title">I love technology.</h2>
      <div className="about-content" data-reveal>
        <div className="about-card">
          <p>
            I started programming at 13 because I wanted to make games. Since then I have
            also tinkered with Arduino and 3D printing, but game development has been my main focus.
          </p>
          <p>
            Games taught me how to break big, messy problems into systems that work. I'd like to
            apply that in other industries too, especially practical, hands-on engineering work.
          </p>
          <p>
            In my free time, I go skydiving, rock climbing and snowboarding.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
