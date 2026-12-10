import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { portfolio } from "../../data/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { SectionHeader } from "../ui/SectionHeader";
import { ExternalLinkIcon, TrophyIcon } from "../ui/Icons";
import "./Achievements.css";

function CountUp({ value, prefix = "", suffix = "" }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return undefined;
    }
    if (!inView) return undefined;

    const start = performance.now();
    const duration = 950;
    let rafId;

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, prefersReduced]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: (idx) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      delay: idx * 0.1,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export function Achievements() {
  const { competitiveProgramming, achievements } = portfolio;

  if (!competitiveProgramming.length && !achievements.length) return null;

  return (
    <section
      id="achievements"
      className="section-shell"
      aria-label="Competitive Programming and Achievements"
    >
      <div className="section-inner">
        <SectionHeader
          lineStart={44}
          fnName="achievements()"
          title="Competitive Programming & Achievements"
          subtitle="Rated contest standings, algorithmic problem-solving, and national hackathon rankings."
        />

        {competitiveProgramming.length > 0 && (
          <div className="cp-grid">
            {competitiveProgramming.map((cp, idx) => (
              <motion.article
                key={cp.platform}
                className={`cp-card cp-card--${cp.accent}`}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: "some" }}
                variants={cardVariants}
              >
                <div>
                  <div className="cp-top">
                    <div>
                      <h3 className="cp-platform">{cp.platform}</h3>
                      <div className="cp-handle">@{cp.handle}</div>
                    </div>
                    <span className="cp-rank-badge">{cp.rank}</span>
                  </div>

                  <div className="cp-metric-row" style={{ marginTop: "16px", marginBottom: "12px" }}>
                    <span className="cp-metric-value">
                      <CountUp value={cp.metricValue} suffix={cp.metricSuffix} />
                    </span>
                    <span className="cp-metric-label">{cp.metricLabel}</span>
                  </div>

                  <p className="cp-summary">{cp.summary}</p>
                </div>

                {cp.url && (
                  <div className="cp-footer">
                    <span>profile://{cp.handle}</span>
                    <a
                      href={cp.url}
                      target="_blank"
                      rel="noreferrer"
                      className="link-draw"
                      data-cursor="open"
                    >
                      <span>Profile</span>
                      <ExternalLinkIcon size={14} />
                    </a>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        )}

        {achievements.length > 0 && (
          <div className="achievements-grid">
            {achievements.map((item, idx) => (
              <motion.article
                key={item.title}
                className="achievement-card"
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: "some" }}
                variants={cardVariants}
              >
                <div>
                  <div className="achievement-top">
                    <div className="achievement-icon" aria-hidden="true">
                      <TrophyIcon size={18} />
                    </div>
                    <span className="achievement-scale">{item.scale}</span>
                  </div>

                  <div className="achievement-highlight" style={{ marginTop: "14px" }}>
                    <CountUp
                      value={item.countValue}
                      prefix={item.countPrefix || ""}
                      suffix={item.countSuffix || ""}
                    />
                  </div>

                  <h3 className="achievement-title">{item.title}</h3>
                  {item.team && (
                    <div className="achievement-team">
                      Team: {item.team}
                      {item.badgeId ? ` · ID: ${item.badgeId}` : ""}
                    </div>
                  )}

                  <p className="achievement-summary">{item.summary}</p>
                </div>

                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="achievement-link link-draw"
                    data-cursor="open"
                  >
                    <span>View {item.linkLabel || "Proof"}</span>
                    <ExternalLinkIcon size={14} />
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
