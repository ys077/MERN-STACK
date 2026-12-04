function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-header">
        <h3 className="project-title">{project.title}</h3>
        <span className="project-status">{project.status}</span>
      </div>

      <p className="project-summary">{project.summary}</p>

      <ul className="project-tags" aria-label="Technologies used">
        {project.techStack.map((tag) => (
          <li key={tag} className="project-tag">
            {tag}
          </li>
        ))}
      </ul>

      <div className="project-links">
        <a href={project.liveUrl} target="_blank" rel="noreferrer">
          Live Demo
        </a>
        <a href={project.repoUrl} target="_blank" rel="noreferrer">
          Source Code
        </a>
      </div>
    </article>
  );
}

export default ProjectCard;
