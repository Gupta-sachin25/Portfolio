import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { portfolio } from "../../data/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { SectionHeader } from "../ui/SectionHeader";
import { CheckIcon } from "../ui/Icons";
import "./About.css";

export function About() {
  const { personal, about } = portfolio;
  const prefersReduced = useReducedMotion();
  const codeRef = useRef(null);
  const inView = useInView(codeRef, { once: true, amount: 0.2 });
  const [copied, setCopied] = useState(false);

  const handleCopyConfig = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(about.codeStats, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const codeRows = useMemo(() => {
    const entries = Object.entries(about.codeStats);
    const rows = [{ type: "open" }];

    entries.forEach(([key, val], i) => {
      const isLast = i === entries.length - 1;
      if (Array.isArray(val)) {
        rows.push({ type: "array-start", key });
        val.forEach((item, j) => {
          rows.push({
            type: "array-item",
            value: item,
            comma: j < val.length - 1,
          });
        });
        rows.push({ type: "array-end", comma: !isLast });
      } else {
        rows.push({ type: "prop", key, val, comma: !isLast });
      }
    });

    rows.push({ type: "close" });
    return rows;
  }, [about.codeStats]);

  const totalLines = codeRows.length;
  const [visibleLines, setVisibleLines] = useState(prefersReduced ? totalLines : 0);

  useEffect(() => {
    if (prefersReduced) {
      setVisibleLines(totalLines);
      return undefined;
    }
    if (!inView) return undefined;

    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      setVisibleLines(current);
      if (current >= totalLines) clearInterval(timer);
    }, 95);

    return () => clearInterval(timer);
  }, [inView, totalLines, prefersReduced]);

  return (
    <section id="about" className="section-shell" aria-label="About">
      <div className="section-inner">
        <SectionHeader
          lineStart={12}
          fnName="about()"
          title="About Me"
          subtitle="Runtime snapshot: academics, problem-solving, and engineering focus."
        />

        <div className="about-grid">
          <div className="about-left">
            <motion.div
              className="monogram-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="monogram-orbit" aria-hidden="true">
                <span className="monogram-ring" />
                <span className="monogram-ring monogram-ring--inner" />
                <span className="monogram-letters">{personal.initials}</span>
              </div>
              <div className="monogram-meta">
                <div className="monogram-name">{personal.name}</div>
                <div className="monogram-sub">{personal.headline}</div>
                <div className="monogram-sub">{personal.location}</div>
              </div>
            </motion.div>

            <div className="about-lines">
              {about.lines.map((line, idx) => (
                <div key={line} className="about-line-mask">
                  <motion.p
                    className="about-line"
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {line}
                  </motion.p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            ref={codeRef}
            className="code-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="code-card-header">
              <div className="code-card-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>me.config.js</span>
              <button
                type="button"
                className={`code-copy-btn ${copied ? "is-copied" : ""}`}
                onClick={handleCopyConfig}
                data-cursor="copy"
                aria-label="Copy config JSON"
              >
                {copied ? (
                  <>
                    <CheckIcon size={12} />
                    <span>Copied</span>
                  </>
                ) : (
                  <span>Copy JSON</span>
                )}
              </button>
            </div>

            <pre className="code-card-body">
              <code>
                {codeRows.slice(0, visibleLines).map((row, idx) => {
                  const lineNum = idx + 1;

                  if (row.type === "open") {
                    return (
                      <div key={lineNum} className="code-row">
                        <span className="code-ln">{lineNum}</span>
                        <span>
                          <span className="tok-kw">const</span>{" "}
                          <span className="tok-var">me</span>{" "}
                          <span className="tok-punct">= {"{"}</span>
                        </span>
                      </div>
                    );
                  }

                  if (row.type === "prop") {
                    return (
                      <div key={lineNum} className="code-row">
                        <span className="code-ln">{lineNum}</span>
                        <span>
                          {"  "}
                          <span className="tok-prop">{row.key}</span>
                          <span className="tok-punct">: </span>
                          {typeof row.val === "number" ? (
                            <span className="tok-num">{row.val}</span>
                          ) : (
                            <span className="tok-str">"{row.val}"</span>
                          )}
                          {row.comma && <span className="tok-punct">,</span>}
                        </span>
                      </div>
                    );
                  }

                  if (row.type === "array-start") {
                    return (
                      <div key={lineNum} className="code-row">
                        <span className="code-ln">{lineNum}</span>
                        <span>
                          {"  "}
                          <span className="tok-prop">{row.key}</span>
                          <span className="tok-punct">: [</span>
                        </span>
                      </div>
                    );
                  }

                  if (row.type === "array-item") {
                    return (
                      <div key={lineNum} className="code-row">
                        <span className="code-ln">{lineNum}</span>
                        <span>
                          {"    "}
                          <span className="tok-str">"{row.value}"</span>
                          {row.comma && <span className="tok-punct">,</span>}
                        </span>
                      </div>
                    );
                  }

                  if (row.type === "array-end") {
                    return (
                      <div key={lineNum} className="code-row">
                        <span className="code-ln">{lineNum}</span>
                        <span>
                          {"  "}
                          <span className="tok-punct">]{row.comma ? "," : ""}</span>
                        </span>
                      </div>
                    );
                  }

                  return (
                    <div key={lineNum} className="code-row">
                      <span className="code-ln">{lineNum}</span>
                      <span>
                        <span className="tok-punct">{"};"}</span>
                        {!prefersReduced && <span className="code-typing-cursor" aria-hidden="true" />}
                      </span>
                    </div>
                  );
                })}
              </code>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
