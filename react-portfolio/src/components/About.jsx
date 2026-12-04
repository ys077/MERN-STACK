function About({ profile }) {
  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container about-grid">
        <div>
          <span className="about-badge">{profile.availability}</span>
          <h1 id="about-heading" className="about-title">
            Hi, I&apos;m {profile.name}
          </h1>
          <p className="about-tagline">{profile.tagline}</p>
          <p className="about-bio">{profile.bio}</p>

          <div className="about-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>
        </div>

        <aside className="profile-card" aria-label="Developer profile summary">
          <div className="avatar-circle" aria-hidden="true">
            {initials}
          </div>
          <h2>{profile.role}</h2>
          <p className="profile-meta">
            Based in {profile.location} &middot; {profile.email}
          </p>

          <dl className="highlights-list">
            {profile.highlights.map((item) => (
              <div key={item.id} className="highlight-item">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}

export default About;
