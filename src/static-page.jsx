import { renderToStaticMarkup } from 'react-dom/server'
import { projectSections } from './data/projects.js'
import { experience } from './data/experience.js'
import { involvements } from './data/involvements.js'
import { skillGroups } from './data/skills.js'
import { expertiseAreas } from './data/techexpertise.js'
import Contact from './sections/Contact.jsx'
import Hero from './sections/Hero.jsx'

// Braces mark highlighted text in the data files; plain text does not need them.
const plain = (text) => text.replace(/[{}]/g, '')

function Links({ items }) {
  const links = items.filter(([url]) => url)
  if (links.length === 0) return null
  return (
    <ul>
      {links.map(([url, label]) => <li key={url}><a href={url}>{label}</a></li>)}
    </ul>
  )
}

function StaticPage() {
  return (
    <main className="static-page">
      <Hero />

      <section>
        <h2>Experience</h2>
        {experience.map(({ name, role, description }) => (
          <article key={name}>
            <h3>{`${name}: ${role}`}</h3>
            <p>{plain(description)}</p>
          </article>
        ))}
      </section>

      <section id="involvements">
        <h2>Showcase</h2>
        {involvements.map(({ title, description, url, urlLabel, repoUrl, npmUrl }) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{plain(description)}</p>
            <Links items={[[url, urlLabel ?? `View ${title}`], [repoUrl, 'Source code'], [npmUrl, 'npm package']]} />
          </article>
        ))}
      </section>

      <section>
        <h2>Skills</h2>
        {skillGroups.map(({ title, skills }) => <p key={title}>{`${title}: ${skills.join(', ')}`}</p>)}
      </section>

      <section>
        <h2>Expertise</h2>
        {expertiseAreas.map(({ title, description, details = [], links = [] }) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{plain(description)}</p>
            {details.map((detail) => <p key={detail}>{plain(detail)}</p>)}
            <Links items={links.map(({ url, label }) => [url, label])} />
          </article>
        ))}
      </section>

      {projectSections.map((section) => (
        <section key={section.id}>
          <h2>{section.label}</h2>
          {section.projects.map(({ title, description, stack, status, url, urlLabel, repoLink, npmLink }) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{plain(description)}</p>
              {stack.length > 0 && <p>{`Built with: ${stack.join(', ')}`}</p>}
              <p>{`Status: ${status}`}</p>
              <Links items={[[url, urlLabel ?? `View ${title}`], [repoLink, 'Source code'], [npmLink, 'npm package']]} />
            </article>
          ))}
        </section>
      ))}

      <Contact />
    </main>
  )
}

export const render = () =>
  renderToStaticMarkup(<StaticPage />)
    // Decorative copies, such as the glitch effect on the name, would repeat text.
    .replace(/<span aria-hidden="true"[^>]*>[^<]*<\/span>/g, '')
