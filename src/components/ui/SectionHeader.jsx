import { motion } from "framer-motion";

export function SectionHeader({ lineStart = 10, fnName, title, subtitle }) {
  const lines = Array.from({ length: 4 }, (_, i) => String(lineStart + i).padStart(2, "0"));

  return (
    <>
      <div className="editor-gutter" aria-hidden="true">
        {lines.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
      <motion.header
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="fn-signature" aria-hidden="true">
          <span className="fn-kw">async function</span>
          <span className="fn-name">{fnName}</span>
          <span className="fn-brace">{"{"}</span>
        </div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </motion.header>
    </>
  );
}
