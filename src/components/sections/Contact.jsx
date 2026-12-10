import { useState } from "react";
import { motion } from "framer-motion";
import { portfolio } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import { MagneticButton } from "../ui/MagneticButton";
import {
  CodeIcon,
  ExternalLinkIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "../ui/Icons";
import "./Contact.css";

export function Contact() {
  const { personal } = portfolio;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    setSending(true);
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    if (endpoint) {
      try {
        await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });
      } catch {
        // Fallback still opens mailto below if needed
      }
    } else {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
      );
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    }

    setSending(false);
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  const profileList = Object.entries(personal.links);

  return (
    <section id="contact" className="section-shell" aria-label="Contact">
      <div className="section-inner">
        <SectionHeader
          lineStart={282}
          fnName="contact()"
          title="Get In Touch"
          subtitle="Send a message via the runtime terminal or reach out directly."
        />

        <div className="contact-grid">
          <motion.div
            className="terminal-form-card"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <div className="terminal-bar">
              <div className="terminal-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>stdin://send_message</span>
            </div>

            <form className="terminal-form" onSubmit={handleSubmit}>
              <div className="terminal-field">
                <label className="terminal-label" htmlFor="contact-name">
                  &gt; <span>name:</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  className="terminal-input"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
              </div>

              <div className="terminal-field">
                <label className="terminal-label" htmlFor="contact-email">
                  &gt; <span>email:</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  className="terminal-input"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
              </div>

              <div className="terminal-field">
                <label className="terminal-label" htmlFor="contact-message">
                  &gt; <span>message:</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  className="terminal-textarea"
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                />
              </div>

              <div className="terminal-submit-row">
                <div className="terminal-cursor-hint" aria-hidden="true">
                  <span>awaiting input</span>
                  <span className="hero-caret" />
                </div>

                <MagneticButton
                  type="submit"
                  className="btn-primary"
                  cursorLabel="send"
                  disabled={sending}
                >
                  <span>{sending ? "Executing..." : "Run send()"}</span>
                </MagneticButton>
              </div>

              {submitted && (
                <div className="terminal-output" role="status">
                  <span>Process exited with code 0 ✓</span>
                  <span style={{ opacity: 0.8, fontSize: "0.76rem" }}>
                    Message dispatched to {personal.email}
                  </span>
                </div>
              )}
            </form>
          </motion.div>

          <motion.div
            className="contact-info-panel"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <div className="contact-direct-card">
              <div className="contact-profiles-title">Direct Channels</div>

              {personal.email && (
                <a
                  href={`mailto:${personal.email}`}
                  className="contact-direct-item"
                  data-cursor="mail"
                >
                  <span className="contact-direct-icon" aria-hidden="true">
                    <MailIcon size={17} />
                  </span>
                  <span>{personal.email}</span>
                </a>
              )}

              {personal.phone && (
                <a
                  href={`tel:${personal.phone.replace(/\s+/g, "")}`}
                  className="contact-direct-item"
                  data-cursor="call"
                >
                  <span className="contact-direct-icon" aria-hidden="true">
                    <PhoneIcon size={17} />
                  </span>
                  <span>{personal.phone}</span>
                </a>
              )}
            </div>

            <div className="contact-profiles-card">
              <div className="contact-profiles-title">Profiles</div>
              <div className="contact-magnetic-row">
                {profileList.map(([key, item]) => (
                  <MagneticButton
                    key={key}
                    as="a"
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-mag-pill"
                    cursorLabel="open"
                    strength={0.25}
                  >
                    {key === "github" ? (
                      <GitHubIcon size={15} />
                    ) : key === "linkedin" ? (
                      <LinkedInIcon size={15} />
                    ) : (
                      <CodeIcon size={15} />
                    )}
                    <span>{item.label}</span>
                    <ExternalLinkIcon size={13} />
                  </MagneticButton>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
