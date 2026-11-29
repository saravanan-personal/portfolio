import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "./data/profile.js";
import { experience, awards } from "./data/experience.js";
import Section from "./components/Section.jsx";
import Counter from "./components/Counter.jsx";
import Achievement from "./components/Achievement.jsx";
import Skills from "./components/Skills.jsx";
import Repos from "./components/Repos.jsx";

export default function App() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("theme") ? localStorage.getItem("theme") === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; }
    catch { return false; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  }, [dark]);

  return (
    <>
      <nav>
        <a href="#top" className="logo">SP</a>
        <div className="links">
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#awards">Awards</a>
          <button className="theme" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? "☀️" : "🌙"}</button>
        </div>
      </nav>

      <main id="top">
        <header className="hero">
          <motion.span className="wave emoji" animate={{ rotate: [0, 14, -8, 14, 0] }} transition={{ duration: 1.6, delay: 0.4 }}>👋</motion.span>
          <h1>Hi, I'm {profile.name}</h1>
          <p className="role">{profile.title}</p>
          <p className="tagline">{profile.tagline}</p>
          <div className="cta">
            <a className="btn primary" href={profile.resume}>📄 Resume</a>
            <a className="btn" href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <div className="stats">
            {profile.stats.map((s) => (
              <div key={s.label} className="stat">
                <b><Counter {...s} /></b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </header>

        <Section id="experience" emoji="💼" title="Experience">
          <p className="muted">Click any achievement to expand it.</p>
          {experience.map((job) => (
            <div key={job.role + job.period} className="job">
              <div className="job-head">
                <h3>{job.role} <span>· {job.company}</span></h3>
                <em>{job.period}</em>
              </div>
              {job.achievements.map((a) => <Achievement key={a.title} {...a} />)}
            </div>
          ))}
        </Section>

        <Section id="skills" emoji="🛠️" title="Skills"><Skills /></Section>
        <Section id="projects" emoji="🧪" title="Projects"><Repos /></Section>

        <Section id="awards" emoji="🏅" title="Awards">
          {awards.map((a) => <Achievement key={a.title} {...a} />)}
        </Section>

        <Section id="education" emoji="🎓" title="Education">
          <p><strong>{profile.education.school}</strong><br />{profile.education.degree} · {profile.education.score}</p>
        </Section>
      </main>

      <footer>
        <p>Let's connect on <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> ✌️</p>
        <small>© {new Date().getFullYear()} {profile.name}</small>
      </footer>
    </>
  );
}
