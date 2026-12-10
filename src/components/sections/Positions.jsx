import { motion } from "framer-motion";
import { portfolio } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import "./Positions.css";

export function Positions() {
  const { positions } = portfolio;
  if (!positions.length) return null;

  return (
    <section
      id="positions"
      className="section-shell"
      aria-label="Positions of Responsibility"
    >
      <div className="section-inner">
        <SectionHeader
          lineStart={176}
          fnName="leadership()"
          title="Positions of Responsibility"
          subtitle="Community mentorship and core leadership in collegiate programming."
        />

        <div className="positions-grid">
          {positions.map((pos, idx) => (
            <motion.article
              key={pos.role}
              className="position-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="position-head">
                <div>
                  <h3 className="position-role">{pos.role}</h3>
                  <div className="position-org">
                    {pos.organization} · {pos.type}
                  </div>
                </div>
                <span className="position-period">{pos.period}</span>
              </div>

              <ul className="position-bullets">
                {pos.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
