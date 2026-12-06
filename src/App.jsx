import { useEffect, useState } from "react";
import { profile } from "./data/profile.js";
import { recognition } from "./data/work.js";
import Section from "./components/Section.jsx";
import Entry from "./components/Entry.jsx";
import Lead from "./components/Lead.jsx";
import Projects from "./components/Projects.jsx";
import Repos from "./components/Repos.jsx";

const nav = [
  ["about", "About me"],
  ["skills", "Skills"],
  ["impact", "Impact"],
  ["lead", "Lead"],
  ["projects", "Projects"],
  ["recognition", "Recognition"],
  ["education", "Education"],
];

// Small inline icons so we don't need an icon library.
const icons = {
  github: "M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z",
  linkedin: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  download: "M12 3a1 1 0 0 1 1 1v9.59l3.3-3.3a1 1 0 1 1 1.4 1.42l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 1 1 1.4-1.42l3.3 3.3V4a1 1 0 0 1 1-1ZM4 19a1 1 0 0 1 1 1h14a1 1 0 1 1 2 0 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 1 1 0 0 1 1-1Z",
};
const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden><path d={icons[name]} /></svg>
);

// [label, href, icon, isDownload]
const links = [
  profile.github && ["GitHub", `https://github.com/${profile.github}`, "github"],
  ["LinkedIn", profile.linkedin, "linkedin"],
  ["Download resume", profile.resume, "download", true],
].filter(Boolean);

// Minimal outline icons for the skill categories.
const skillIcons = {
  code: <><path d="m8 7-5 5 5 5" /><path d="m16 7 5 5-5 5" /><path d="m14 4-4 16" /></>,
  cloud: <path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 8.5a4.75 4.75 0 0 1 0 9.5H7Z" />,
  database: <><ellipse cx="12" cy="5.5" rx="8" ry="3" /><path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13" /><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" /></>,
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />,
};
const SkillIcon = ({ name }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{skillIcons[name]}</svg>
);

const initials = profile.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");
  const [active, setActive] = useState("about");

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  }, [dark]);

  // Highlight the nav item of the section currently in view.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" }
    );
    nav.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <div className="layout">
      <aside className="rail">
        <div>
          {profile.avatar
            ? <img className="avatar" src={profile.avatar} alt="" width="64" height="64" />
            : <div className="avatar" aria-hidden>{initials}</div>}
          <h1 className="name">{profile.name}</h1>
          <p className="role">{profile.title}</p>
          <div className="links">
            {links.map(([label, href, icon, file]) => (
              file
                ? <a key={label} href={href} download aria-label={label} title={label}><Icon name={icon} /></a>
                : <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}><Icon name={icon} /></a>
            ))}
          </div>
          <nav aria-label="Sections">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>{label}</a>
            ))}
          </nav>
        </div>
        <div className="rail-foot">
          <button className="theme" onClick={() => setDark(!dark)} aria-pressed={dark}>
            {dark ? "Light mode" : "Dark mode"}
          </button>
        </div>
      </aside>

      <main>
        <Section id="about" label="About me">
          <p className="about">{profile.about}</p>
        </Section>

        <Section id="skills" label="Technical skills">
          <div className="skills">
            {profile.focus.map((f) => (
              <div key={f.title} className="skill">
                <h3><SkillIcon name={f.icon} />{f.title}</h3>
                <div className="chips">{f.tools.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="impact" label="Impact">
          <div className="entries">
            {profile.impact.map((i) => (
              <Entry key={i.title} metric={i.metric ?? `${i.prefix ?? ""}${i.value}${i.suffix ?? ""}`} title={i.title} summary={i.summary}>
                {i.details.map((p) => <p key={p}>{p}</p>)}
                {i.points && <ul>{i.points.map((p) => <li key={p}>{p}</li>)}</ul>}
              </Entry>
            ))}
          </div>
        </Section>

        <Section id="lead" label="Lead">
          <Lead />
        </Section>

        <Section id="projects" label="Projects">
          <Projects />
        </Section>

        <Section id="recognition" label="Recognition">
          <div className="entries">
            {recognition.map((r) => (
              <Entry key={r.title} badge={r.tag} title={r.title} summary={r.summary}>
                <p>{r.details}</p>
              </Entry>
            ))}
          </div>
        </Section>

        <Section id="education" label="Education">
          <div className="entries">
            <div className="entry">
              <div className="entry-text">
                <strong>{profile.education.degree}</strong>
                <small>{profile.education.school} · {profile.education.score}</small>
              </div>
            </div>
          </div>
        </Section>

        {profile.github && <Repos />}

        <footer>© {new Date().getFullYear()} {profile.name}</footer>
      </main>
    </div>
  );
}
