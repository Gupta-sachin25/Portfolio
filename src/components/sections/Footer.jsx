import { portfolio } from "../../data/portfolio";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <span className="footer-return">return 0;</span>{" "}
          <span>
            // {portfolio.personal.name} · {portfolio.personal.headline}
          </span>
        </div>
        <div className="footer-hint">
          Tip: type <kbd>ac</kbd> anywhere
        </div>
      </div>
    </footer>
  );
}
