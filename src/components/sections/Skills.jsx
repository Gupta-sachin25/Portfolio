import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { portfolio } from "../../data/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { SectionHeader } from "../ui/SectionHeader";
import "./Skills.css";

const ACCENT_HEX = {
  dark: {
    cyan: "#38BDF8",
    violet: "#818CF8",
    lime: "#34D399",
    amber: "#FBBF24",
    coral: "#FB7185",
    text: "#FFFFFF",
    muted: "#94A3B8",
    surface: "#0D0D14",
    edge: "rgba(255, 255, 255, 0.16)",
  },
  light: {
    cyan: "#0284C7",
    violet: "#4F46E5",
    lime: "#059669",
    amber: "#D97706",
    coral: "#E11D48",
    text: "#0F172A",
    muted: "#475569",
    surface: "#FFFFFF",
    edge: "rgba(15, 23, 42, 0.18)",
  },
};

const SHORT_LABEL = {
  "Data Structures and Algorithms (DSA)": "DSA",
  "Database Management Systems (DBMS)": "DBMS",
  "Operating Systems (OS)": "OS",
  "Object-Oriented Programming (OOP)": "OOP",
  "Google Cloud Platform": "GCP",
};

export function Skills({ theme }) {
  const { skills } = portfolio;
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const activeCatRef = useRef(null);

  useEffect(() => {
    activeCatRef.current = activeCategory;
  }, [activeCategory]);

  const palette = ACCENT_HEX[theme === "light" ? "light" : "dark"];

  const graphSeed = useMemo(() => {
    const nodes = [];
    const edges = [];
    const totalCats = skills.length;

    skills.forEach((group, catIdx) => {
      const angle = (catIdx / totalCats) * Math.PI * 2 - Math.PI / 2;
      const hubX = 0.5 + Math.cos(angle) * 0.24;
      const hubY = 0.5 + Math.sin(angle) * 0.24;
      const hubId = `hub-${catIdx}`;

      nodes.push({
        id: hubId,
        label: group.category,
        fullLabel: group.category,
        category: group.category,
        accent: group.accent,
        isHub: true,
        nx: hubX,
        ny: hubY,
        vx: 0,
        vy: 0,
        radius: 11,
      });

      group.items.forEach((item, itemIdx) => {
        const subAngle = angle + ((itemIdx - (group.items.length - 1) / 2) * 0.52);
        const dist = 0.13 + (itemIdx % 2) * 0.045;
        const nodeId = `skill-${catIdx}-${itemIdx}`;
        nodes.push({
          id: nodeId,
          label: SHORT_LABEL[item] || item,
          fullLabel: item,
          category: group.category,
          accent: group.accent,
          isHub: false,
          nx: Math.min(0.88, Math.max(0.12, hubX + Math.cos(subAngle) * dist)),
          ny: Math.min(0.88, Math.max(0.12, hubY + Math.sin(subAngle) * dist)),
          vx: 0,
          vy: 0,
          radius: 6.5,
        });
        edges.push([hubId, nodeId, group.category, group.accent]);
      });
    });

    return { nodes, edges };
  }, [skills]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const simNodes = graphSeed.nodes.map((n) => ({
      ...n,
      x: n.nx * width,
      y: n.ny * height,
      targetX: n.nx * width,
      targetY: n.ny * height,
    }));

    const nodeMap = new Map(simNodes.map((n) => [n.id, n]));
    let dragNode = null;
    let hoveredNode = null;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      simNodes.forEach((n) => {
        n.targetX = n.nx * width;
        n.targetY = n.ny * height;
        if (prefersReduced) {
          n.x = n.targetX;
          n.y = n.targetY;
        }
      });
    };

    resize();
    window.addEventListener("resize", resize);

    const findNodeAt = (px, py) => {
      for (let i = simNodes.length - 1; i >= 0; i--) {
        const n = simNodes[i];
        const hitR = n.isHub ? 24 : 20;
        if (Math.hypot(n.x - px, n.y - py) <= hitR) {
          return n;
        }
      }
      return null;
    };

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const onPointerDown = (e) => {
      const pos = getPos(e);
      const hit = findNodeAt(pos.x, pos.y);
      if (hit) {
        dragNode = hit;
        dragNode.pinned = true;
        canvas.setPointerCapture(e.pointerId);
      }
    };

    const onPointerMove = (e) => {
      const pos = getPos(e);
      if (dragNode) {
        const clampedX = Math.min(width - 42, Math.max(42, pos.x));
        const clampedY = Math.min(height - 28, Math.max(36, pos.y));
        dragNode.x = clampedX;
        dragNode.y = clampedY;
        dragNode.targetX = clampedX;
        dragNode.targetY = clampedY;
        dragNode.nx = clampedX / (width || 1);
        dragNode.ny = clampedY / (height || 1);
        dragNode.vx = 0;
        dragNode.vy = 0;
        return;
      }

      const hit = findNodeAt(pos.x, pos.y);
      if (hit !== hoveredNode) {
        hoveredNode = hit;
        setActiveCategory(hit ? hit.category : null);
      }
    };

    const onPointerUp = (e) => {
      if (dragNode) {
        dragNode.targetX = dragNode.x;
        dragNode.targetY = dragNode.y;
        dragNode.nx = dragNode.x / (width || 1);
        dragNode.ny = dragNode.y / (height || 1);
        dragNode.vx = 0;
        dragNode.vy = 0;
        try {
          canvas.releasePointerCapture(e.pointerId);
        } catch {
          // ignore
        }
        dragNode = null;
      }
    };

    const onPointerLeave = () => {
      if (!dragNode) {
        hoveredNode = null;
        setActiveCategory(null);
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);

    let rafId;
    let timeAcc = 0;
    const step = () => {
      timeAcc += 0.014;
      if (!prefersReduced) {
        // Force-directed tick: repulsion + spring to edge hub + gentle anchor
        for (let i = 0; i < simNodes.length; i++) {
          const a = simNodes[i];
          if (a === dragNode || a.pinned) continue;

          // Anchor pull so layout stays balanced
          a.vx += (a.targetX - a.x) * 0.015;
          a.vy += (a.targetY - a.y) * 0.015;

          for (let j = i + 1; j < simNodes.length; j++) {
            const b = simNodes[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const distSq = dx * dx + dy * dy + 0.01;
            const minSep = a.isHub || b.isHub ? 78 : 54;
            if (distSq < minSep * minSep) {
              const dist = Math.sqrt(distSq);
              const force = ((minSep - dist) / minSep) * 0.55;
              const fx = (dx / dist) * force;
              const fy = (dy / dist) * force;
              if (a !== dragNode && !a.pinned) {
                a.vx += fx;
                a.vy += fy;
              }
              if (b !== dragNode && !b.pinned) {
                b.vx -= fx;
                b.vy -= fy;
              }
            }
          }
        }

        // Edge spring attraction
        for (const [uId, vId] of graphSeed.edges) {
          const u = nodeMap.get(uId);
          const v = nodeMap.get(vId);
          if (!u || !v) continue;
          const dx = v.x - u.x;
          const dy = v.y - u.y;
          const dist = Math.hypot(dx, dy) || 1;
          const rest = Math.min(width, height) * 0.16;
          const pull = (dist - rest) * 0.008;
          if (u !== dragNode && !u.pinned) {
            u.vx += (dx / dist) * pull;
            u.vy += (dy / dist) * pull;
          }
          if (v !== dragNode && !v.pinned) {
            v.vx -= (dx / dist) * pull;
            v.vy -= (dy / dist) * pull;
          }
        }

        for (const n of simNodes) {
          if (n === dragNode || n.pinned) continue;
          n.vx *= 0.86;
          n.vy *= 0.86;
          n.x = Math.min(width - 42, Math.max(42, n.x + n.vx));
          n.y = Math.min(height - 28, Math.max(36, n.y + n.vy));
        }
      }

      // Draw
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const currentActive = activeCatRef.current;

      // Edges + animated signal packets
      graphSeed.edges.forEach(([uId, vId, cat, accent], eIdx) => {
        const u = nodeMap.get(uId);
        const v = nodeMap.get(vId);
        if (!u || !v) return;
        const isGroupActive = !currentActive || currentActive === cat;

        ctx.beginPath();
        ctx.moveTo(u.x, u.y);
        ctx.lineTo(v.x, v.y);
        ctx.strokeStyle = isGroupActive && currentActive ? palette[accent] : palette.edge;
        ctx.globalAlpha = currentActive ? (isGroupActive ? 0.68 : 0.12) : 0.72;
        ctx.lineWidth = isGroupActive && currentActive ? 1.6 : 1;
        ctx.stroke();

        if (!prefersReduced && isGroupActive) {
          const speed = currentActive ? 1.45 : 0.85;
          const t = (timeAcc * speed + eIdx * 0.19) % 1;
          const px = u.x + (v.x - u.x) * t;
          const py = u.y + (v.y - u.y) * t;
          const pktColor = palette[accent] || palette.cyan;

          // Soft outer spark halo
          ctx.beginPath();
          ctx.arc(px, py, currentActive ? 7.5 : 5.5, 0, Math.PI * 2);
          ctx.fillStyle = pktColor;
          ctx.globalAlpha = currentActive ? 0.28 : 0.18;
          ctx.fill();

          // Bright traveling packet core
          ctx.beginPath();
          ctx.arc(px, py, currentActive ? 3.5 : 2.6, 0, Math.PI * 2);
          ctx.fillStyle = pktColor;
          ctx.globalAlpha = currentActive ? 1 : 0.82;
          ctx.fill();
        }
      });

      // Nodes
      for (const n of simNodes) {
        const isGroupActive = !currentActive || currentActive === n.category;
        const color = palette[n.accent] || palette.cyan;
        ctx.globalAlpha = isGroupActive ? 1 : 0.22;

        if (n.isHub || (currentActive && isGroupActive)) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius + 6, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.globalAlpha = isGroupActive ? (n.isHub ? 0.16 : 0.12) : 0.04;
          ctx.fill();
          ctx.globalAlpha = isGroupActive ? 1 : 0.22;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.isHub ? color : palette.surface;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = color;
        ctx.stroke();

        // Label
        ctx.font = n.isHub
          ? '600 11px "Space Grotesk", sans-serif'
          : '500 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillStyle = n.isHub ? color : palette.text;
        ctx.fillText(n.label, n.x, n.y + n.radius + 14);
      }

      ctx.restore();
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [graphSeed, palette, prefersReduced]);

  if (!skills.length) return null;

  return (
    <section id="skills" className="section-shell" aria-label="Technical Skills">
      <div className="section-inner">
        <SectionHeader
          lineStart={132}
          fnName="skills()"
          title="Skills & Core Concepts"
          subtitle="Interactive force-directed dependency graph — hover or drag nodes to inspect each stack group."
        />

        <div className="skills-layout">
          <motion.div
            className="skills-graph-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <canvas
              ref={canvasRef}
              className="skills-canvas"
              data-cursor="drag"
              aria-label="Interactive force-directed graph of technical skills grouped by category"
            />
          </motion.div>

          <div className="skills-sidebar">
            {skills.map((group, gIdx) => {
              const isHighlighted = activeCategory === group.category;
              const isDimmed = activeCategory && activeCategory !== group.category;
              const dotColor = `var(--${group.accent})`;

              return (
                <motion.div
                  key={group.category}
                  className={`skills-group-card ${isHighlighted ? "is-highlighted" : ""} ${
                    isDimmed ? "is-dimmed" : ""
                  }`}
                  initial={prefersReduced ? false : { opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: gIdx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setActiveCategory(group.category)}
                  onMouseLeave={() => setActiveCategory(null)}
                >
                  <div className="skills-group-head">
                    <h3 className="skills-group-title">
                      <span
                        className="skills-group-dot"
                        style={{ backgroundColor: dotColor }}
                        aria-hidden="true"
                      />
                      <span>{group.category}</span>
                    </h3>
                    <span className="skills-group-count">{group.items.length}</span>
                  </div>

                  <div className="skills-chip-list">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className={`skills-chip ${isHighlighted ? "is-active" : ""}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
