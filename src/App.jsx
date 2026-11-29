import { useEffect, useState } from "react";
import { profile } from "./data/profile.js";
import { recognition } from "./data/work.js";
import Section from "./components/Section.jsx";
import Impact from "./components/Impact.jsx";
import Achievement from "./components/Achievement.jsx";
import Work from "./components/Work.jsx";
import Repos from "./components/Repos.jsx";

const tabs = [
  ["overview", "Overview"],
  ["impact", "Impact"],
  ["work", "Selected work"],
  ["projects", "Projects"],
];

// Small inline icons so we don't need an icon library.
const icons = {
  github: "M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z",
  linkedin: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  download: "M12 3a1 1 0 0 1 1 1v9.59l3.3-3.3a1 1 0 1 1 1.4 1.42l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 1 1 1.4-1.42l3.3 3.3V4a1 1 0 0 1 1-1ZM4 19a1 1 0 0 1 1 1h14a1 1 0 1 1 2 0 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 1 1 0 0 1 1-1Z",
};
const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden><path d={icons[name]} /></svg>
);

export default function App() {
  // Dark is the default; a visitor's own toggle choice is remembered.
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("theme") !== "light"; } catch { return true; }
  });
  const [active, setActive] = useState("overview");
  const [area, setArea] = useState("All");
  const [impactRun, setImpactRun] = useState(0); // bump to replay the Impact counters

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  }, [dark]);

  // Highlight the tab of the section currently in view.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    tabs.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const showArea = (title) => {
    setArea(title);
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="page">
      <div className="frame">
        <header className="hero">
          <img className="avatar" src={profile.avatar} alt={profile.name} width="168" height="168" />
          <div className="hero-text">
            <p className="eyebrow">👋 Hi, I'm</p>
            <h1>{profile.name}</h1>
            <p className="role">{profile.title}</p>
            <p className="about">{profile.tagline}</p>
            <div className="socials">
              <a className="round" href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
              <a className="round" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            </div>
          </div>
        </header>

        <nav className="tabs">
          <div className="tab-links">
            {tabs.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? "on" : ""}
                onClick={id === "impact" ? () => setImpactRun((r) => r + 1) : undefined}>{label}</a>
            ))}
          </div>
          <button className="theme" onClick={() => setDark(!dark)} aria-label="Toggle dark mode" aria-pressed={dark}>
            <span className="emoji" aria-hidden>{dark ? "☀️" : "🌙"}</span>
            <span>{dark ? "Light" : "Dark"}</span>
          </button>
        </nav>

        <div className="body">
          <aside className="side">
            <div className="block">
              <h2 className="side-title">Toolkit</h2>
              {profile.focus.map((f) => (
                <div key={f.title} className="tool-group">
                  <h3><span className="emoji">{f.emoji}</span> {f.title}</h3>
                  <div className="chips">{f.tools.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                </div>
              ))}
            </div>

            <div className="block" id="recognition">
              <h2 className="side-title">Recognition</h2>
              {recognition.map((a) => <Achievement key={a.title} {...a} />)}
            </div>
          </aside>

          <main>
            <Section id="overview" emoji="🎯" title="What I do">
              <p className="lead">{profile.about}</p>
              <div className="focus">
                {profile.focus.map((f) => (
                  <button key={f.title} className="card" onClick={() => showArea(f.title)}>
                    <span className="card-icon">{f.emoji}</span>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                    <span className="card-link">See work →</span>
                  </button>
                ))}
              </div>

              <div className="actions">
                <div className="cta">
                  <a className="btn primary" href={profile.resume}><Icon name="download" /> Download resume</a>
                </div>
              </div>

              <dl className="facts">
                {profile.facts.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </Section>

            <Section id="impact" emoji="📈" title="Impact">
              <p className="muted">Click any result for the problem, approach and outcome.</p>
              <Impact items={profile.impact} replay={impactRun} />
            </Section>

            <Section id="work" emoji="🛠️" title="Selected work">
              <p className="muted">Filter by area, and click any item for details.</p>
              <Work area={area} setArea={setArea} />
            </Section>

            <Section id="projects" emoji="🧪" title="Projects"><Repos /></Section>
          </main>
        </div>

        <footer>© {new Date().getFullYear()} {profile.name}</footer>
      </div>
    </div>
  );
}
