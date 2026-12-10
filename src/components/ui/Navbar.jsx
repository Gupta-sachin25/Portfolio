import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolio } from "../../data/portfolio";
import { ThemeToggle } from "./ThemeToggle";
import { CloseIcon, MenuIcon } from "./Icons";
import "./Navbar.css";

export function Navbar({ activeId, onNavigate, theme, setTheme }) {
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) {
        setHidden(false);
      } else if (y > lastY.current + 8) {
        setHidden(true);
        setMobileOpen(false);
      } else if (y < lastY.current - 8) {
        setHidden(false);
      }
      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    onNavigate(`#${id}`);
  };

  return (
    <>
      <motion.header
        className="nav-floating-wrap"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -96 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav className="nav-pill" aria-label="Primary navigation">
          <a
            href="#hero"
            className="nav-brand"
            data-cursor="top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("hero");
            }}
          >
            <span className="nav-brand-dot" aria-hidden="true" />
            <span>{portfolio.personal.initials}.dev</span>
          </a>

          <div className="nav-links">
            {portfolio.sectionOrder.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${isActive ? "is-active" : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-active-bg"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          <span className="nav-divider" aria-hidden="true" />

          <ThemeToggle theme={theme} setTheme={setTheme} />

          <button
            type="button"
            className="nav-mobile-trigger"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="nav-mobile-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            {portfolio.sectionOrder.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-mobile-link ${isActive ? "is-active" : ""}`}
                  onClick={() => handleLinkClick(item.id)}
                >
                  <span>{item.label}</span>
                  <span className="nav-mobile-fn">{item.fn}</span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
