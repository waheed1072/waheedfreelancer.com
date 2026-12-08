"use client";
import { useState } from "react";
import site, { waLink } from "../site.config";

// Messages are delivered to site.email through FormSubmit (formsubmit.co), which needs no server.
// The first message ever sent triggers a one-time activation email to that address.
export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return; // spam bot filled the hidden field
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.name || "(not given)",
          email: data.email,
          message: data.message,
          _subject: `Website message from ${data.name || data.email}`,
          _replyto: data.email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === "false" || json.success === false) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-done" role="status">
        <h3>Thanks, your message is on its way.</h3>
        <p>I usually reply within a few hours. For anything urgent, WhatsApp is fastest.</p>
        <button type="button" className="btn ghost" onClick={() => setStatus("idle")}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <h3>Send a message</h3>
      <label>
        <span>Name</span>
        <input type="text" name="name" autoComplete="name" />
      </label>
      <label>
        <span>Email <b className="req" aria-hidden="true">*</b></span>
        <input type="email" name="email" autoComplete="email" required aria-required="true" />
      </label>
      <label>
        <span>Message <b className="req" aria-hidden="true">*</b></span>
        <textarea name="message" rows={6} required aria-required="true" />
      </label>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
      <p className="form-hint"><b className="req">*</b> Required</p>
      <p className="form-hint">
        Have a file to share? Send it on <a href={waLink()} target="_blank" rel="noopener">WhatsApp</a> or email it to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <p className="form-error" role="alert">
          The message couldn&apos;t be sent. Please email <a href={`mailto:${site.email}`}>{site.email}</a> directly.
        </p>
      )}
    </form>
  );
}
