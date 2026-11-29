import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// One expandable achievement. Reused for every item in data/experience.js
export default function Achievement({ emoji, title, summary, details, tag }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`ach ${open ? "open" : ""}`}>
      <button className="ach-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="emoji">{emoji}</span>
        <span className="ach-text">
          <strong>{title}</strong>
          <small>{summary}</small>
        </span>
        {tag && <span className="tag">{tag}</span>}
        <span className="chev" aria-hidden>▾</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="ach-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <p>{details}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
