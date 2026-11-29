import { work } from "../data/work.js";
import Achievement from "./Achievement.jsx";

const areas = ["All", ...new Set(work.map((w) => w.area))];

// `area` is controlled by App so the "What I do" cards can pre-select a filter.
export default function Work({ area, setArea }) {
  return (
    <>
      <div className="filters">
        {areas.map((a) => (
          <button key={a} className={a === area ? "on" : ""} onClick={() => setArea(a)}>{a}</button>
        ))}
      </div>
      {work.filter((w) => area === "All" || w.area === area).map((w) => (
        <Achievement key={w.title} {...w} />
      ))}
    </>
  );
}
