import { FaEnvelope } from "react-icons/fa";
import "./Contact.css";

const contactEmail = "navyacodes26@gmail.com";

export default function Contact() {
  function openEmailDraft(event) {
    event.preventDefault();

    const fields = new FormData(event.currentTarget);
    const name = fields.get("name").trim();
    const email = fields.get("email").trim();
    const subject = fields.get("subject").trim();
    const message = fields.get("message").trim().replace(/\r?\n/g, "\r\n");
    const body = [message, "", `From: ${name} <${email}>`].join("\r\n");

    window.location.href =
      `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <main className="contact-page page-entrance">
      <header className="contact-header">
        <h1 className="text-white-gradient">Contact</h1>
        <p>
          Have an opportunity or a project in mind? I’d like to hear from you.
        </p>
      </header>

      <form className="contact-form" onSubmit={openEmailDraft}>
        <div className="contact-form-row">
          <div className="contact-field">
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" autoComplete="name" maxLength={100} required />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required />
          </div>
        </div>
        <div className="contact-field">
          <label htmlFor="contact-subject">Subject</label>
          <input id="contact-subject" name="subject" maxLength={120} required />
        </div>
        <div className="contact-field">
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows={6} maxLength={2000} required />
        </div>
        <div className="contact-form-footer">
          <button type="submit" aria-describedby="contact-email-note">
            <FaEnvelope aria-hidden="true" />
            Open email draft
          </button>
          <p id="contact-email-note">
            Opens your email app to review and send. You can also email me directly at{" "}
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
          </p>
        </div>
      </form>
    </main>
  );
}
