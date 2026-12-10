import { motion } from "framer-motion";
import { portfolio } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import { ExternalLinkIcon } from "../ui/Icons";
import "./Certifications.css";

export function Certifications() {
  const { certifications } = portfolio;
  if (!certifications.length) return null;

  return (
    <section id="certifications" className="section-shell" aria-label="Certifications">
      <div className="section-inner">
        <SectionHeader
          lineStart={248}
          fnName="certifications()"
          title="Certifications"
          subtitle="Verified coursework and competitive programming credentials."
        />

        <div className="certs-grid">
          {certifications.map((cert, idx) => (
            <motion.article
              key={cert.title}
              className="cert-card"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: false, amount: "some" }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div>
                <div className="cert-top" style={{ marginBottom: "10px" }}>
                  <h3 className="cert-title">{cert.title}</h3>
                  {cert.badge && <span className="cert-badge">{cert.badge}</span>}
                </div>
                <p className="cert-desc">{cert.description}</p>
              </div>

              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="cert-link link-draw"
                  data-cursor="open"
                >
                  <span>View {cert.linkLabel || "Certificate"}</span>
                  <ExternalLinkIcon size={14} />
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
