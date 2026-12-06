import { useEffect, useState } from "react";
import { profile } from "../data/profile.js";
import Section from "./Section.jsx";

// Loads your public repos from the GitHub API in the visitor's browser.
// Renders nothing (not even the heading) until repos load, or if the request fails.
export default function Repos() {
  const [repos, setRepos] = useState([]);
  const user = profile.github;

  useEffect(() => {
    fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=40`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) =>
        setRepos(
          d.filter((r) => !r.fork && r.name.toLowerCase() !== `${user}.github.io`)
            .sort((a, b) => b.stargazers_count - a.stargazers_count)
            .slice(0, 6)
        )
      )
      .catch(() => {});
  }, [user]);

  if (!repos.length) return null;
  return (
    <Section id="repos" label="GitHub">
      <div className="repos">
        {repos.map((r) => (
          <a key={r.id} className="repo" href={r.html_url} target="_blank" rel="noreferrer">
            <strong>{r.name}</strong>
            <small>{r.description || "No description yet."}</small>
            <span className="meta">{r.language && <i>{r.language}</i>}<i>★ {r.stargazers_count}</i></span>
          </a>
        ))}
      </div>
    </Section>
  );
}
