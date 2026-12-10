import { MoonIcon, SunIcon } from "./Icons";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export function ThemeToggle({ theme, setTheme }) {
  const prefersReduced = useReducedMotion();

  const toggleTheme = (e) => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const apply = () => {
      setTheme(nextTheme);
      document.documentElement.setAttribute("data-theme", nextTheme);
    };

    if (
      prefersReduced ||
      typeof document.startViewTransition !== "function"
    ) {
      apply();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      apply();
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 520,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle-btn"
      data-cursor={theme === "dark" ? "light" : "dark"}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? <SunIcon size={15} /> : <MoonIcon size={15} />}
    </button>
  );
}
