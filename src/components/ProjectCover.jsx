export function ProjectCover({ project, dialog = false }) {
  if (project.image) {
    return (
      <img
        className={`${dialog ? 'project-dialog-art' : 'project-art'}${project.containImages ? ' project-image--contain' : ''}`}
        src={project.image}
        alt=""
      />
    )
  }

  const variant = (project.title.length % 4) + 1
  return (
    <div
      aria-hidden="true"
      className={`${dialog ? 'project-dialog-art' : 'project-art'} project-art--fallback project-art--fallback-${variant}`}
    />
  )
}
