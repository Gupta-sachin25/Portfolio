import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { portfolio } from "../../data/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import "./BootLoader.css";

export function BootLoader({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [splitting, setSplitting] = useState(false);

  const execName = portfolio.meta.executableName;
  const moduleNames = portfolio.sectionOrder
    .slice(1, 5)
    .map((s) => s.fn)
    .join(", ");

  useEffect(() => {
    if (prefersReduced) {
      onComplete();
      return undefined;
    }

    const t1 = setTimeout(() => setStep(1), 320);
    const t2 = setTimeout(() => setStep(2), 780);
    const t3 = setTimeout(() => setStep(3), 1280);
    const t4 = setTimeout(() => setSplitting(true), 1650);
    const t5 = setTimeout(() => onComplete(), 2200);

    const onKeyDown = (e) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        onComplete();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [prefersReduced, onComplete]);

  if (prefersReduced) return null;

  return (
    <div className="boot-overlay" role="dialog" aria-label="Loading portfolio runtime">
      <motion.div
        className="boot-half boot-half--top"
        initial={{ y: 0 }}
        animate={{ y: splitting ? "-100%" : 0 }}
        transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="boot-half boot-half--bottom"
        initial={{ y: 0 }}
        animate={{ y: splitting ? "100%" : 0 }}
        transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
      />

      <motion.div
        className="boot-terminal-wrap"
        animate={{ opacity: splitting ? 0 : 1, scale: splitting ? 0.96 : 1 }}
        transition={{ duration: 0.25 }}
      >
        <div className="boot-terminal">
          <div className="boot-chrome">
            <div className="boot-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="boot-muted" style={{ fontSize: "0.74rem" }}>
              runtime://boot
            </span>
            <button
              type="button"
              className="boot-skip"
              onClick={onComplete}
              data-cursor="skip"
            >
              Skip [Esc]
            </button>
          </div>

          <div className="boot-body">
            <div className="boot-line">
              <span className="boot-prompt">$</span>
              <span>
                g++ -O2 portfolio.cpp -o {execName}
              </span>
            </div>

            {step >= 1 && (
              <motion.div
                className="boot-line boot-muted"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <span>[1/2]</span>
                <span>Linking runtime modules: {moduleNames}...</span>
              </motion.div>
            )}

            {step >= 2 && (
              <motion.div
                className="boot-line boot-muted"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <span>[2/2]</span>
                <span>Hydrating {portfolio.personal.name} &amp; initializing call stack...</span>
              </motion.div>
            )}

            {step >= 3 && (
              <motion.div
                className="boot-line boot-ok"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <span>✓</span>
                <span>Compiled successfully. Running ./{execName}...</span>
              </motion.div>
            )}

            <div className="boot-progress-track" aria-hidden="true">
              <motion.div
                className="boot-progress-fill"
                initial={{ width: "8%" }}
                animate={{ width: step >= 3 ? "100%" : step >= 2 ? "74%" : step >= 1 ? "42%" : "18%" }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
