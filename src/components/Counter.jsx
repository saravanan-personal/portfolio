import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

// Counts up the first time the number is seen after page load.
// Changing `replay` (e.g. clicking the Impact tab) runs the count-up again.
export default function Counter({ value, prefix = "", suffix = "", replay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    setN(0);
    // Small delay on replays so the count starts as the smooth scroll arrives.
    const c = animate(0, value, { duration: 1.4, delay: replay ? 0.35 : 0, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value, replay]);

  return <span ref={ref}>{prefix}{n}{suffix}</span>;
}
