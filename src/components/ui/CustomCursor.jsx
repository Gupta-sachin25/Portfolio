import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import "./CustomCursor.css";

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: -100, y: -100, rx: -100, ry: -100 });
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorState, setCursorState] = useState({ active: false, label: "" });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer || prefersReduced) {
      document.body.classList.remove("has-custom-cursor");
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    let rafId;
    const render = () => {
      pos.current.rx += (pos.current.x - pos.current.rx) * 0.16;
      pos.current.ry += (pos.current.y - pos.current.ry) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.current.rx}px, ${pos.current.ry}px, 0)`;
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    const onMouseMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      setVisible(true);

      const target = e.target?.closest?.(
        "[data-cursor], a, button, [role='button'], input, textarea"
      );
      if (target) {
        const label = target.getAttribute("data-cursor") || "";
        setCursorState({ active: true, label });
      } else {
        setCursorState({ active: false, label: "" });
      }
    };

    const onMouseLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [prefersReduced]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        aria-hidden="true"
        style={{ opacity: visible && !cursorState.label ? 1 : 0 }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`custom-cursor-ring ${cursorState.active ? "is-active" : ""} ${
          cursorState.label ? "is-labeled" : ""
        }`}
        style={{ opacity: visible ? 1 : 0 }}
      >
        {cursorState.label && <span className="custom-cursor-label">{cursorState.label}</span>}
      </div>
    </>
  );
}
