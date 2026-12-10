import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio } from "../../data/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { SectionHeader } from "../ui/SectionHeader";
import { CloseIcon, ExternalLinkIcon, GitHubIcon } from "../ui/Icons";
import "./Projects.css";

gsap.registerPlugin(ScrollTrigger);

function ProjectCoverSvg({ id }) {
  if (id === "resumearn") {
    return (
      <svg viewBox="0 0 600 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="bg-re" x1="0" y1="0" x2="600" y2="220" gradientUnits="userSpaceOnUse">
            <stop stopColor="#080C17" />
            <stop offset="1" stopColor="#0E1324" />
          </linearGradient>
          <linearGradient id="stroke-re" x1="60" y1="30" x2="540" y2="190" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" />
            <stop offset="0.5" stopColor="#34D399" />
            <stop offset="1" stopColor="#FBBF24" />
          </linearGradient>
        </defs>
        <rect width="600" height="220" fill="url(#bg-re)" />
        <g opacity="0.18" stroke="#38BDF8" strokeWidth="1">
          <path d="M0 55H600M0 110H600M0 165H600" />
          <path d="M120 0V220M240 0V220M360 0V220M480 0V220" />
        </g>
        <polygon
          points="300,32 390,72 390,148 300,188 210,148 210,72"
          stroke="url(#stroke-re)"
          strokeWidth="2.2"
          fill="rgba(56,189,248,0.08)"
        />
        <polygon
          points="300,56 362,84 362,136 300,164 238,136 238,84"
          stroke="#34D399"
          strokeOpacity="0.7"
          strokeWidth="1.6"
          fill="rgba(52,211,153,0.08)"
        />
        <circle cx="300" cy="110" r="18" className="svg-pulse-node" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="2.2" />
        <circle cx="110" cy="70" r="6" className="svg-pulse-node" fill="#38BDF8" />
        <circle cx="490" cy="150" r="6" className="svg-pulse-node" fill="#FBBF24" />
        <path d="M116 70H210M390 150H484" className="svg-flow-line" stroke="url(#stroke-re)" strokeWidth="2" strokeDasharray="5 5" />
      </svg>
    );
  }

  if (id === "portfolio") {
    return (
      <svg viewBox="0 0 600 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="bg-pf" x1="0" y1="0" x2="600" y2="220" gradientUnits="userSpaceOnUse">
            <stop stopColor="#070B14" />
            <stop offset="1" stopColor="#120E1E" />
          </linearGradient>
          <linearGradient id="ring-pf" x1="180" y1="30" x2="420" y2="190" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" />
            <stop offset="0.5" stopColor="#818CF8" />
            <stop offset="1" stopColor="#34D399" />
          </linearGradient>
        </defs>
        <rect width="600" height="220" fill="url(#bg-pf)" />
        <circle cx="300" cy="110" r="78" stroke="url(#ring-pf)" strokeWidth="1.8" strokeDasharray="6 6" className="svg-flow-line" />
        <circle cx="300" cy="110" r="52" stroke="#34D399" strokeOpacity="0.6" strokeWidth="1.6" />
        <circle cx="300" cy="110" r="24" fill="#818CF8" fillOpacity="0.2" stroke="#38BDF8" strokeWidth="2" className="svg-pulse-node" />
        <circle cx="222" cy="110" r="6" className="svg-pulse-node" fill="#38BDF8" />
        <circle cx="378" cy="110" r="6" className="svg-pulse-node" fill="#34D399" />
        <circle cx="300" cy="32" r="5" className="svg-pulse-node" fill="#FBBF24" />
        <path d="M120 110H222M378 110H480" className="svg-flow-line" stroke="url(#ring-pf)" strokeWidth="1.6" strokeDasharray="4 4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 600 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="bg-ks" x1="0" y1="0" x2="600" y2="220" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0C0A16" />
          <stop offset="1" stopColor="#0D161C" />
        </linearGradient>
        <linearGradient id="wave-ks" x1="0" y1="110" x2="600" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FB7185" />
          <stop offset="0.5" stopColor="#38BDF8" />
          <stop offset="1" stopColor="#FBBF24" />
        </linearGradient>
      </defs>
      <rect width="600" height="220" fill="url(#bg-ks)" />
      <path
        d="M0 140C90 95 160 175 260 120C360 65 440 165 600 95"
        className="svg-wave-flow"
        stroke="url(#wave-ks)"
        strokeWidth="2.6"
        fill="none"
      />
      <path
        d="M0 165C110 120 190 190 300 135C410 80 480 175 600 125"
        stroke="#FB7185"
        strokeOpacity="0.48"
        strokeWidth="1.6"
        fill="none"
      />
      <path
        d="M0 110C100 65 180 140 280 92C380 44 470 135 600 70"
        stroke="#34D399"
        strokeOpacity="0.45"
        strokeWidth="1.6"
        fill="none"
      />
      <circle cx="260" cy="120" r="8" className="svg-pulse-node" fill="#38BDF8" />
      <circle cx="300" cy="135" r="6" className="svg-pulse-node" fill="#FBBF24" />
      <circle cx="430" cy="108" r="7" className="svg-pulse-node" fill="#FB7185" />
    </svg>
  );
}

function ProjectCard({ project, index, onSelect }) {
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cardRef.current.style.setProperty("--mx", `${x}px`);
    cardRef.current.style.setProperty("--my", `${y}px`);

    if (!prefersReduced && !window.matchMedia("(pointer: coarse)").matches) {
      const rx = ((y / rect.height) - 0.5) * -7;
      const ry = ((x / rect.width) - 0.5) * 7;
      cardRef.current.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div className="project-card-wrap">
      <motion.article
        ref={cardRef}
        layoutId={`project-card-${project.id}`}
        className="project-card"
        data-cursor="view"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(project);
          }
        }}
        tabIndex={0}
        role="button"
        aria-label={`Inspect ${project.title} project details`}
      >
        <div className="project-cover">
          <ProjectCoverSvg id={project.id} />
          <span className="project-cover-tag">0{index + 1} // {project.subtitle}</span>
        </div>

        <div className="project-body">
          <div className="project-title-row">
            <h3 className="project-title">{project.title}</h3>
          </div>

          <p className="project-oneliner">{project.oneLiner}</p>

          {project.metric && <div className="project-metric-pill">{project.metric}</div>}

          <div className="project-chips">
            {project.techStack.map((tech, idx) => (
              <motion.span
                key={tech}
                className="project-chip"
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04, duration: 0.3 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>

          <div className="project-footer">
            <span className="project-inspect-hint">Click to inspect architecture →</span>

            <div className="project-links" onClick={(e) => e.stopPropagation()}>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-ext-link link-draw"
                  data-cursor="open"
                >
                  <span>Live</span>
                  <ExternalLinkIcon size={14} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-ext-link link-draw"
                  data-cursor="open"
                >
                  <GitHubIcon size={14} />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function Projects() {
  const { projects } = portfolio;
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (prefersReduced || !sectionRef.current || !trackRef.current) return undefined;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 961px)", () => {
      const track = trackRef.current;
      const getScrollAmount = () => {
        const extra = track.offsetLeft + track.scrollWidth - window.innerWidth + 48;
        return Math.max(0, extra);
      };

      if (getScrollAmount() <= 40) return undefined;

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 10%",
          end: () => `+=${getScrollAmount() + 260}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [prefersReduced, projects.length]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  if (!projects.length) return null;

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="projects-section"
      aria-label="Projects"
    >
      <div className="projects-header-wrap">
        <div className="projects-header-inner">
          <SectionHeader
            lineStart={88}
            fnName="projects()"
            title="Featured Projects"
            subtitle="Full-stack systems built from scratch — hover to inspect, click any card for the full breakdown."
          />
        </div>
      </div>

      <div className="projects-track-viewport">
        <div ref={trackRef} className="projects-track">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              layoutId={`project-card-${selected.id}`}
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="project-modal-cover">
                <ProjectCoverSvg id={selected.id} />
                <button
                  type="button"
                  className="project-modal-close"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  data-cursor="close"
                >
                  <CloseIcon size={18} />
                </button>
              </div>

              <div className="project-modal-body">
                <div>
                  <div className="project-subtitle" style={{ marginBottom: "6px" }}>
                    {selected.subtitle}
                  </div>
                  <h3 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>{selected.title}</h3>
                </div>

                {selected.metric && (
                  <div className="project-metric-pill" style={{ width: "fit-content" }}>
                    {selected.metric}
                  </div>
                )}

                <ul className="project-modal-bullets">
                  {selected.bullets.map((b, bIdx) => (
                    <motion.li
                      key={b}
                      initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: 0.08 + bIdx * 0.06 }}
                    >
                      {b}
                    </motion.li>
                  ))}
                </ul>

                <div className="project-chips">
                  {selected.techStack.map((tech) => (
                    <span key={tech} className="project-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-modal-actions">
                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary"
                      data-cursor="open"
                    >
                      <span>Open Live App</span>
                      <ExternalLinkIcon size={16} />
                    </a>
                  )}
                  {selected.githubUrl && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary"
                      data-cursor="open"
                    >
                      <GitHubIcon size={16} />
                      <span>View Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
