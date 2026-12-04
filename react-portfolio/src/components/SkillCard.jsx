function SkillCard({ skill }) {
  return (
    <article className="skill-card">
      <div className="skill-top">
        <div>
          <span className="skill-category">{skill.category}</span>
          <h3 className="skill-name">{skill.name}</h3>
        </div>
        <span className="skill-level">{skill.level}</span>
      </div>

      <p className="skill-desc">{skill.description}</p>

      <div
        className="skill-meter-track"
        role="progressbar"
        aria-label={`${skill.name} proficiency`}
        aria-valuenow={skill.proficiency}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="skill-meter-fill"
          style={{ width: `${skill.proficiency}%` }}
        />
      </div>
    </article>
  );
}

export default SkillCard;
