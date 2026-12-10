import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { portfolio } from "../../data/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { SectionHeader } from "../ui/SectionHeader";
import "./Education.css";

export function Education() {
  const { education } = portfolio;
  const prefersReduced = useReducedMotion();
  const wrapRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start 80%", "end 60%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  if (!education.length) return null;

  return (
    <section id="education" className="section-shell" aria-label="Education">
      <div className="section-inner">
        <SectionHeader
          lineStart={210}
          fnName="education()"
          title="Education"
          subtitle="Academic foundation in Computer Science and national entrance qualifiers."
        />

        <div ref={wrapRef} className="timeline-wrap">
          <svg
            className="timeline-svg"
            viewBox="0 0 4 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="edu-line-grad" x1="0" y1="0" x2="0" y2="400" gradientUnits="userSpaceOnUse">
                <stop stopColor="#38BDF8" />
                <stop offset="0.5" stopColor="#34D399" />
                <stop offset="1" stopColor="#FBBF24" />
              </linearGradient>
            </defs>
            <line
              x1="2"
              y1="0"
              x2="2"
              y2="400"
              stroke="var(--border)"
              strokeWidth="2"
            />
            <motion.line
              x1="2"
              y1="0"
              x2="2"
              y2="400"
              stroke="url(#edu-line-grad)"
              strokeWidth="3"
              style={{ pathLength: prefersReduced ? 1 : pathLength }}
            />
          </svg>

          {education.map((edu, idx) => (
            <motion.article
              key={edu.institution}
              className="timeline-item"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -20, y: 12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: false, amount: "some" }}
              transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="timeline-node" aria-hidden="true" />
              <div className="edu-header">
                <div>
                  <h3 className="edu-institution">{edu.institution}</h3>
                  <div className="edu-degree">{edu.degree}</div>
                </div>
                <div className="edu-meta-right">
                  <span className="edu-period">{edu.period}</span>
                  <span className="edu-location">{edu.location}</span>
                </div>
              </div>

              <div className="edu-footer">
                {edu.scoreValue && (
                  <span className="edu-score-pill">
                    {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                )}
                {edu.highlights?.map((h) => (
                  <span key={h} className="edu-highlight">
                    • {h}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
