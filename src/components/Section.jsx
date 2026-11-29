import { motion } from "framer-motion";

export default function Section({ id, emoji, title, children }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
    >
      <h2><span className="emoji">{emoji}</span> {title}</h2>
      {children}
    </motion.section>
  );
}
