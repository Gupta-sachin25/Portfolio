import { useEffect, useRef, useState } from "react";

export function useAcEasterEgg() {
  const [visible, setVisible] = useState(false);
  const bufferRef = useRef("");
  const timerRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || e.target?.isContentEditable) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const ch = e.key?.toLowerCase();
      if (!ch || ch.length !== 1) return;

      bufferRef.current = (bufferRef.current + ch).slice(-2);
      if (bufferRef.current === "ac") {
        bufferRef.current = "";
        setVisible(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setVisible(false), 3000);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return { visible, dismiss: () => setVisible(false) };
}
