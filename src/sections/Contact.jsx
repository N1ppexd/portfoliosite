function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <h2 data-reveal id="contact-title">Contact me</h2>
      <p data-reveal>
        I'm looking for a summer job, project work or a thesis topic. If you have something in
        mind, send me an email, see what I'm working on on GitHub, or connect with me on LinkedIn.
      </p>
      <a
        className="button button-light"
        data-reveal
        href="https://github.com/N1ppexd"
        target="_blank"
        rel="noreferrer"
      >
        Visit GitHub <span aria-hidden="true">↗</span>
      </a>

      <a
        className="button button-light"
        data-reveal
        href="mailto:niilohanni@gmail.com"
      >
        Send email
      </a>

      <a
        className="button button-light"
        data-reveal
        href="https://www.linkedin.com/in/niilo-hanni-992518257/"
        target="_blank"
        rel="noreferrer"
      >
        Visit LinkedIn <span aria-hidden="true">↗</span>
      </a>
    </section>
  )
}

export default Contact
