import SkillCard from './SkillCard';

function Skills({ skills }) {
  return (
    <section
      id="skills"
      className="section section-alt"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <header className="section-header">
          <p className="section-eyebrow">Capabilities</p>
          <h2 id="skills-heading" className="section-title">
            Technical Skills
          </h2>
          <p className="section-subtitle">
            Core technologies and engineering practices I use to build
            maintainable, accessible web applications.
          </p>
        </header>

        <div className="skills-grid">
          {skills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
