import { motion } from "framer-motion";
import { portfolio } from "../../data/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { SectionHeader } from "../ui/SectionHeader";
import "./Positions.css";

export function Positions() {
  const { positions } = portfolio;
  const prefersReduced = useReducedMotion();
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
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, x: idx % 2 === 0 ? -24 : 24, y: 12 }
              }
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: false, amount: "some" }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="position-head">
                <div>
                  <h3 className="position-role">{pos.role}</h3>
                  <div className="position-org">
                    {pos.organization} · {pos.type}
                  </div>
                </div>
                <span className="position-period">
                  {pos.period.includes("Present") && (
                    <span className="position-live-dot" aria-hidden="true" />
                  )}
                  <span>{pos.period}</span>
                </span>
              </div>

              <ul className="position-bullets">
                {pos.bullets.map((b, bIdx) => (
                  <motion.li
                    key={b}
                    initial={prefersReduced ? false : { opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.15 + bIdx * 0.06 }}
                  >
                    {b}
                  </motion.li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
