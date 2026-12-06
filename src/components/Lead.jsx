import { lead } from "../data/work.js";
import Entry from "./Entry.jsx";

export default function Lead() {
  return (
    <div className="entries">
      {lead.map((w) => (
        <Entry key={w.title} metric={w.tag} title={w.title} summary={w.summary}>
          <p>{w.details}</p>
        </Entry>
      ))}
    </div>
  );
}
