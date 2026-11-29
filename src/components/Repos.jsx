import { useEffect, useState } from "react";
import { profile } from "../data/profile.js";

// Loads your public repos from the GitHub API in the visitor's browser.
export default function Repos() {
  const [repos, setRepos] = useState(null);
  const [error, setError] = useState(false);
  const user = profile.github;

  useEffect(() => {
    if (user.startsWith("your-")) return setError(true);
    fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=40`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) =>
        setRepos(
          d.filter((r) => !r.fork && r.name.toLowerCase() !== `${user}.github.io`)
            .sort((a, b) => b.stargazers_count - a.stargazers_count)
            .slice(0, 6)
        )
      )
      .catch(() => setError(true));
  }, [user]);

  if (error)
    return <p className="muted">Set your GitHub username in <code>src/data/profile.js</code> to show repos here, or visit <a href={`https://github.com/${user}`}>GitHub</a>.</p>;
  if (!repos) return <p className="muted">Loading repos…</p>;
  return (
    <div className="repos">
      {repos.map((r) => (
        <a key={r.id} className="repo" href={r.html_url} target="_blank" rel="noreferrer">
          <strong>📁 {r.name}</strong>
          <small>{r.description || "No description yet."}</small>
          <span className="meta">{r.language && <i>{r.language}</i>}<i>★ {r.stargazers_count}</i></span>
        </a>
      ))}
    </div>
  );
}
