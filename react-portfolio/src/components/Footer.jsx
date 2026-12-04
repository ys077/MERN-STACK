const CURRENT_YEAR = new Date().getFullYear();

function Footer({ name }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          &copy; {CURRENT_YEAR} {name}. Built with React.
        </p>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
