import { useEffect, useState } from "react";

export function useActiveSection(sections) {
  const [activeId, setActiveId] = useState(sections[0]?.id || "hero");

  useEffect(() => {
    if (!sections?.length) return undefined;

    let rafPending = false;

    const updateActive = () => {
      rafPending = false;
      const triggerY = window.innerHeight * 0.38;
      let current = sections[0].id;

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        // Use viewport-relative rect.top so GSAP pin-spacer wrappers never skew offsetTop
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = sec.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        current = sections[sections.length - 1].id;
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    const initTimer = setTimeout(updateActive, 200);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections]);

  return activeId;
}
