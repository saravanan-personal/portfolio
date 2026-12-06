import { projects } from "../data/projects.js";
import Entry from "./Entry.jsx";

export default function Projects() {
  return (
    <div className="entries">
      {projects.map((p) => (
        <Entry key={p.name} metric={p.tag} title={p.name} summary={p.summary}>
          <p>{p.about}</p>
          <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="chips">{p.stack.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          {p.images.length > 0 && (
            <div className="shots">
              {p.images.map(({ file, caption }) => (
                <figure key={file}>
                  <a href={`projects/${file}`} target="_blank" rel="noreferrer">
                    <img src={`projects/${file}`} alt={caption} loading="lazy" />
                  </a>
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </Entry>
      ))}
    </div>
  );
}
