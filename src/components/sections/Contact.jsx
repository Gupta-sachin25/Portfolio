import { useState } from "react";
import { motion } from "framer-motion";
import { portfolio } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import { MagneticButton } from "../ui/MagneticButton";
import {
  CheckIcon,
  CodeIcon,
  ExternalLinkIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "../ui/Icons";
import "./Contact.css";

export function Contact() {
  const { personal } = portfolio;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [focusedField, setFocusedField] = useState(null);
  const [status, setStatus] = useState({ state: "idle", note: "" });
  const [sending, setSending] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(personal.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    setSending(true);
    setStatus({ state: "idle", note: "" });
    const endpoint =
      import.meta.env.VITE_FORMSPREE_ENDPOINT ||
      `https://formsubmit.co/ajax/${encodeURIComponent(personal.email)}`;

    try {
      const payload = import.meta.env.VITE_FORMSPREE_ENDPOINT
        ? form
        : {
            name: form.name,
            email: form.email,
            _replyto: form.email,
            _subject: `Portfolio Message from ${form.name}`,
            message: form.message,
            _captcha: "false",
          };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      const needsActivation =
        typeof data.message === "string" &&
        data.message.toLowerCase().includes("activation");

      setStatus({
        state: "success",
        note: needsActivation
          ? `One-time activation email sent to ${personal.email}. Open it and click Activate so messages arrive directly.`
          : `Delivered directly to ${personal.email}.`,
      });
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus({
        state: "error",
        note: `Could not reach mail relay right now. Please email ${personal.email} directly.`,
      });
    } finally {
      setSending(false);
    }
  };

  const profileList = Object.entries(personal.links);

  return (
    <section id="contact" className="section-shell" aria-label="Contact">
      <div className="section-inner">
        <SectionHeader
          lineStart={282}
          fnName="contact()"
          title="Get In Touch"
          subtitle="Write a message below or copy my email directly — happy to connect."
        />

        <div className="contact-grid">
          <motion.div
            className="terminal-form-card"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 0.55 }}
          >
            <div className="terminal-bar">
              <div className="terminal-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>message://{personal.name}</span>
            </div>

            <div className="terminal-recipient-bar">
              <span className="terminal-recipient-label">
                <span>To:</span>
                <strong>{personal.email}</strong>
              </span>
              <button
                type="button"
                className={`contact-copy-btn ${copiedEmail ? "is-copied" : ""}`}
                onClick={handleCopyEmail}
                data-cursor="copy"
              >
                {copiedEmail ? (
                  <>
                    <CheckIcon size={12} />
                    <span>Copied</span>
                  </>
                ) : (
                  <span>Copy Email</span>
                )}
              </button>
            </div>

            <form className="terminal-form" onSubmit={handleSubmit}>
              <div className={`terminal-field ${focusedField === "name" ? "is-focused" : ""}`}>
                <label className="terminal-label" htmlFor="contact-name">
                  <span className="terminal-prompt-arrow">&gt;</span>{" "}
                  <span>Your Name:</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  className="terminal-input"
                  placeholder="Enter your name"
                  value={form.name}
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
              </div>

              <div className={`terminal-field ${focusedField === "email" ? "is-focused" : ""}`}>
                <label className="terminal-label" htmlFor="contact-email">
                  <span className="terminal-prompt-arrow">&gt;</span>{" "}
                  <span>Your Email (so I can reply):</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  className="terminal-input"
                  placeholder="you@example.com"
                  value={form.email}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
              </div>

              <div className={`terminal-field ${focusedField === "message" ? "is-focused" : ""}`}>
                <label className="terminal-label" htmlFor="contact-message">
                  <span className="terminal-prompt-arrow">&gt;</span>{" "}
                  <span>Message:</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  className="terminal-textarea"
                  placeholder="Write your message for Sachin..."
                  value={form.message}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                />
              </div>

              <div className="terminal-submit-row">
                <div className="terminal-cursor-hint">
                  <span>Sends directly to {personal.email}</span>
                </div>

                <MagneticButton
                  type="submit"
                  className="btn-primary"
                  cursorLabel="send"
                  disabled={sending}
                >
                  <span>{sending ? "Sending..." : "Send Message →"}</span>
                </MagneticButton>
              </div>

              {status.state === "success" && (
                <div className="terminal-output" role="status">
                  <span>Process exited with code 0 ✓</span>
                  <span style={{ opacity: 0.85, fontSize: "0.76rem" }}>{status.note}</span>
                </div>
              )}

              {status.state === "error" && (
                <div className="terminal-output terminal-output--error" role="alert">
                  <span>Process exited with code 1</span>
                  <span style={{ opacity: 0.9, fontSize: "0.76rem" }}>{status.note}</span>
                </div>
              )}
            </form>
          </motion.div>

          <motion.div
            className="contact-info-panel"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <div className="contact-direct-card">
              <div className="contact-profiles-title">Direct Contact</div>

              {personal.email && (
                <div className="contact-direct-row">
                  <a
                    href={`mailto:${personal.email}`}
                    className="contact-direct-link"
                    data-cursor="mail"
                  >
                    <span className="contact-direct-icon" aria-hidden="true">
                      <MailIcon size={17} />
                    </span>
                    <span className="contact-direct-meta">
                      <span className="contact-direct-label">Email</span>
                      <span className="contact-direct-value">{personal.email}</span>
                    </span>
                  </a>
                  <button
                    type="button"
                    className={`contact-copy-btn ${copiedEmail ? "is-copied" : ""}`}
                    onClick={handleCopyEmail}
                    data-cursor="copy"
                  >
                    {copiedEmail ? "Copied" : "Copy"}
                  </button>
                </div>
              )}

              {personal.phone && (
                <div className="contact-direct-row">
                  <a
                    href={`tel:${personal.phone.replace(/\s+/g, "")}`}
                    className="contact-direct-link"
                    data-cursor="call"
                  >
                    <span className="contact-direct-icon" aria-hidden="true">
                      <PhoneIcon size={17} />
                    </span>
                    <span className="contact-direct-meta">
                      <span className="contact-direct-label">Phone</span>
                      <span className="contact-direct-value">{personal.phone}</span>
                    </span>
                  </a>
                  <button
                    type="button"
                    className={`contact-copy-btn ${copiedPhone ? "is-copied" : ""}`}
                    onClick={handleCopyPhone}
                    data-cursor="copy"
                  >
                    {copiedPhone ? "Copied" : "Copy"}
                  </button>
                </div>
              )}
            </div>

            <div className="contact-profiles-card">
              <div className="contact-profiles-title">Profiles</div>
              <div className="contact-magnetic-row">
                {profileList.map(([key, item], pIdx) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: pIdx * 0.05 }}
                  >
                    <MagneticButton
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
                      ) : key === "instagram" ? (
                        <InstagramIcon size={15} />
                      ) : (
                        <CodeIcon size={15} />
                      )}
                      <span>{item.label}</span>
                      <ExternalLinkIcon size={13} />
                    </MagneticButton>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
