import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Counter from "./Counter.jsx";

// One expandable impact row: animated number + title, with paragraphs and bullet points inside.
function ImpactItem({ value, prefix, suffix, title, summary, details = [], points = [], replay }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`impact ${open ? "open" : ""}`}>
      <button className="impact-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <b className="impact-num"><Counter value={value} prefix={prefix} suffix={suffix} replay={replay} /></b>
        <span className="impact-text">
          <strong>{title}</strong>
          <small>{summary}</small>
        </span>
        <span className="chev" aria-hidden>▾</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="impact-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="impact-inner">
              {details.map((p) => <p key={p}>{p}</p>)}
              {points.length > 0 && <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Impact({ items, replay }) {
  return <div className="impact-list">{items.map((i) => <ImpactItem key={i.title} {...i} replay={replay} />)}</div>;
}
