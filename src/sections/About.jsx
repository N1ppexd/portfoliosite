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
        <div className="about-card">
          <p>
            In 2026, I worked as an intern at Seppo Gamesmiths Oy, updating and
            refactoring the Nakama backend for Fusion Guards, a live-service mobile game.
          </p>
          <p>
            After my time at Pelifarmi, I helped organize its 2024 and 2025 game jams, and built a Discord bot
            that tracked who was in the building so everyone could be accounted for in case of a fire.
          </p>
          <p>
            I'm active in the games industry, attending events and networking, including a
            game conference in Umeå in 2026.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
