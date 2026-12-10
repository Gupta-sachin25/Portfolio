import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { portfolio } from "../../data/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { MagneticButton } from "../ui/MagneticButton";
import { CodeIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "../ui/Icons";
import "./Hero.css";

const HeroCanvas = lazy(() => import("../ui/HeroCanvas"));

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_#$%";

function useScrambleText(text, active, reduced) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (reduced || !active) {
      setDisplay(text);
      return undefined;
    }

    let frame = 0;
    const totalFrames = 24;
    const interval = setInterval(() => {
      frame += 1;
      const revealed = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split("")
        .map((ch, i) => {
          if (ch === " ") return " ";
          if (i < revealed) return ch;
          return SCRAMBLE_CHARS[(i * 7 + frame * 3) % SCRAMBLE_CHARS.length];
        })
        .join("");
      setDisplay(next);
      if (frame >= totalFrames) {
        setDisplay(text);
        clearInterval(interval);
      }
    }, 34);

    return () => clearInterval(interval);
  }, [text, active, reduced]);

  return display;
}

function useTypewriter(roles, reduced) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced || !roles?.length) return undefined;
    const current = roles[roleIdx % roles.length];

    let timeout;
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), 46);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1700);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), 24);
    } else {
      setDeleting(false);
      setRoleIdx((r) => (r + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [roles, roleIdx, charIdx, deleting, reduced]);

  if (reduced) return roles[0] || "";
  const current = roles[roleIdx % roles.length] || "";
  return current.slice(0, charIdx);
}

export function Hero({ bootDone, theme, onNavigate }) {
  const prefersReduced = useReducedMotion();
  const { personal, meta, achievements, competitiveProgramming } = portfolio;
  const scrambledName = useScrambleText(personal.name, bootDone, prefersReduced);
  const typedRole = useTypewriter(personal.roles, prefersReduced);

  const icpcItem = achievements.find((a) => a.title === "ICPC");
  const leetcodeItem = competitiveProgramming.find((c) => c.platform === "LeetCode");
  const cfItem = competitiveProgramming.find((c) => c.platform === "Codeforces");

  return (
    <section id="hero" className="hero-section" aria-label="Introduction">
      <div className="hero-glow-fallback" aria-hidden="true" />

      {!prefersReduced && (
        <div className="hero-canvas-layer" aria-hidden="true">
          <Suspense fallback={null}>
            <HeroCanvas theme={theme} />
          </Suspense>
        </div>
      )}

      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={bootDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="hero-status-pill"
        >
          <span className="hero-status-dot" aria-hidden="true" />
          <span>{personal.location}</span>
          <span style={{ opacity: 0.45 }}>|</span>
          <span>./{meta.executableName}</span>
        </motion.div>

        <motion.div
          className="hero-fn-tag"
          initial={{ opacity: 0, y: 14 }}
          animate={bootDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.06 }}
          aria-hidden="true"
        >
          <span>int</span> main() {"{"}
        </motion.div>

        <motion.h1
          className="hero-name"
          initial={{ opacity: 0, y: 20 }}
          animate={bootDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          {scrambledName}
        </motion.h1>

        <motion.div
          className="hero-role-row"
          initial={{ opacity: 0, y: 16 }}
          animate={bootDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.2 }}
        >
          <span className="hero-role-prefix" aria-hidden="true">
            &gt;
          </span>
          <span className="hero-role-text">{typedRole}</span>
          {!prefersReduced && <span className="hero-caret" aria-hidden="true" />}
        </motion.div>

        <motion.div
          className="hero-metrics-strip"
          initial={{ opacity: 0, y: 16 }}
          animate={bootDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.26 }}
        >
          {icpcItem && (
            <div className="hero-metric-chip">
              <span>{icpcItem.title}</span>
              <strong>{icpcItem.highlight}</strong>
            </div>
          )}
          {leetcodeItem && (
            <div className="hero-metric-chip">
              <span>{leetcodeItem.platform}</span>
              <strong>
                {leetcodeItem.rank} ({leetcodeItem.metricValue}
                {leetcodeItem.metricSuffix})
              </strong>
            </div>
          )}
          {cfItem && (
            <div className="hero-metric-chip">
              <span>{cfItem.platform}</span>
              <strong>
                {cfItem.rank} ({cfItem.metricValue}
                {cfItem.metricSuffix})
              </strong>
            </div>
          )}
        </motion.div>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 18 }}
          animate={bootDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.32 }}
        >
          <MagneticButton
            as="a"
            href="#projects"
            className="btn-primary"
            cursorLabel="view"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("#projects");
            }}
          >
            <CodeIcon size={17} />
            <span>View Projects</span>
          </MagneticButton>

          <MagneticButton
            as="a"
            href={meta.resumeUrl}
            download="Sachin_Gupta_Resume.pdf"
            className="btn-secondary"
            cursorLabel="pdf"
          >
            <DownloadIcon size={17} />
            <span>Download Resume</span>
          </MagneticButton>
        </motion.div>

        <motion.div
          className="hero-socials"
          initial={{ opacity: 0 }}
          animate={bootDone ? { opacity: 1 } : {}}
          transition={{ duration: 0.55, delay: 0.4 }}
        >
          {personal.links.github && (
            <a
              href={personal.links.github.url}
              target="_blank"
              rel="noreferrer"
              className="hero-social-link"
              data-cursor="open"
            >
              <GitHubIcon size={16} />
              <span>{personal.links.github.label}</span>
            </a>
          )}
          {personal.links.linkedin && (
            <a
              href={personal.links.linkedin.url}
              target="_blank"
              rel="noreferrer"
              className="hero-social-link"
              data-cursor="open"
            >
              <LinkedInIcon size={16} />
              <span>{personal.links.linkedin.label}</span>
            </a>
          )}
          {personal.email && (
            <a
              href={`mailto:${personal.email}`}
              className="hero-social-link"
              data-cursor="mail"
            >
              <MailIcon size={16} />
              <span>{personal.email}</span>
            </a>
          )}
        </motion.div>
      </div>

      <div className="hero-scroll-hint" aria-hidden="true">
        <span>scroll</span>
        <span className="hero-scroll-line" />
      </div>
    </section>
  );
}
