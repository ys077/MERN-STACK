import ProjectCard from './ProjectCard';

function Projects({ projects }) {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <header className="section-header">
          <p className="section-eyebrow">Selected Work</p>
          <h2 id="projects-heading" className="section-title">
            Featured Projects
          </h2>
          <p className="section-subtitle">
            A collection of React applications focused on clean component
            architecture, state management, and responsive design.
          </p>
        </header>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
