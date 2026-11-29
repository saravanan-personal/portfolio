import { useState } from "react";
import { profile } from "../data/profile.js";

export default function Skills() {
  const groups = Object.keys(profile.skills);
  const [active, setActive] = useState("All");
  const shown = active === "All" ? groups : [active];
  return (
    <>
      <div className="filters">
        {["All", ...groups].map((g) => (
          <button key={g} className={g === active ? "on" : ""} onClick={() => setActive(g)}>{g}</button>
        ))}
      </div>
      {shown.map((g) => (
        <div key={g} className="skill-group">
          <h3>{g}</h3>
          <div className="chips">
            {profile.skills[g].map((s) => <span key={s} className="chip">{s}</span>)}
          </div>
        </div>
      ))}
    </>
  );
}
