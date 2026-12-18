"use client";
import { useState } from "react";
import { Send } from "lucide-react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return <div className="form-message contact-sent">
      <strong>Thanks for getting in touch.</strong>
      <p>This is a demo form, so nothing was actually sent. Connect it to an email service to receive real enquiries.</p>
      <button className="btn btn-dark" type="button" onClick={() => setSent(false)}>Send another message</button>
    </div>;
  }

  return <form className="contact-form" onSubmit={event => { event.preventDefault(); setSent(true); }}>
    <label>Your name<input name="name" type="text" required placeholder="Jane Doe"/></label>
    <label>Email address<input name="email" type="email" required placeholder="jane@example.com"/></label>
    <label>Subject<input name="subject" type="text" placeholder="An order, a product question, something else"/></label>
    <label>Message<textarea name="message" rows={6} required placeholder="How can we help?"/></label>
    <button className="btn btn-dark" type="submit">Send message <Send size={16}/></button>
    <small className="muted">This demo form does not deliver email yet.</small>
  </form>;
}
