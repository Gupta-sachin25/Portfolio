import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { portfolio } from "../../data/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { SectionHeader } from "../ui/SectionHeader";

export function Experience() {
  const { experience } = portfolio;
  const prefersReduced = useReducedMotion();
  const wrapRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start 80%", "end 60%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  if (!experience?.length) return null;

  return (
    <section id="experience" className="section-shell" aria-label="Experience">
      <div className="section-inner">
        <SectionHeader
          lineStart={160}
          fnName="experience()"
          title="Experience"
          subtitle="Industry internships and engineering roles."
        />

        <div ref={wrapRef} className="timeline-wrap">
          <svg className="timeline-svg" viewBox="0 0 4 400" preserveAspectRatio="none" aria-hidden="true">
            <line x1="2" y1="0" x2="2" y2="400" stroke="var(--border)" strokeWidth="2" />
            <motion.line
              x1="2"
              y1="0"
              x2="2"
              y2="400"
              stroke="var(--cyan)"
              strokeWidth="2.5"
              style={{ pathLength: prefersReduced ? 1 : pathLength }}
            />
          </svg>

          {experience.map((exp, idx) => (
            <motion.article
              key={`${exp.company}-${idx}`}
              className="timeline-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <span className="timeline-node" aria-hidden="true" />
              <h3>{exp.role}</h3>
              <p>{exp.company}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
