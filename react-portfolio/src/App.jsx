import { useEffect, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { PROFILE, SKILLS, PROJECTS } from './data/portfolioData';
import './App.css';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  function handleToggleTheme() {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }

  return (
    <div className="portfolio-app" data-theme={theme}>
      <Header
        name={PROFILE.name}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />
      <main>
        <About profile={PROFILE} />
        <Skills skills={SKILLS} />
        <Projects projects={PROJECTS} />
        <Contact profile={PROFILE} />
      </main>
      <Footer name={PROFILE.name} />
    </div>
  );
}

export default App;
