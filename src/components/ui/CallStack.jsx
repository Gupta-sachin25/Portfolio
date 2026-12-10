import { portfolio } from "../../data/portfolio";
import "./CallStack.css";

export function CallStack({ activeId, onNavigate }) {
  const sections = portfolio.sectionOrder;
  const activeIdx = Math.max(
    0,
    sections.findIndex((s) => s.id === activeId)
  );

  return (
    <aside className="callstack-rail" aria-label="Execution call stack">
      <div className="callstack-title">call_stack</div>
      {sections.map((sec, idx) => {
        const isActive = sec.id === activeId;
        const isVisited = idx < activeIdx;
        return (
          <button
            key={sec.id}
            type="button"
            className={`callstack-item ${isActive ? "is-active" : ""} ${
              isVisited ? "is-visited" : ""
            }`}
            onClick={() => onNavigate(`#${sec.id}`)}
            data-cursor="jump"
            aria-current={isActive ? "location" : undefined}
          >
            <span className="callstack-dot" aria-hidden="true" />
            <span className="callstack-fn">{sec.fn}</span>
          </button>
        );
      })}
    </aside>
  );
}
