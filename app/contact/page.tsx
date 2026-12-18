import { Mail, MapPin, Clock } from "lucide-react";
import { ContactForm } from "./contact-form";

export const metadata = { title: "Contact FORMA — Reach Our E-Commerce Support Team", description: "Contact the FORMA team for order inquiries, product questions, or partnership opportunities. Submit your message directly through our contact form for a fast" };

export default function ContactPage() {
  return <main>
    <section className="page-head"><div className="container"><p className="eyebrow">WE&apos;D LOVE TO HEAR FROM YOU</p><h1>Get in touch</h1><p className="muted">Questions about an order, a product or something else entirely.</p></div></section>

    <section className="section container contact-layout">
      <ContactForm/>
      <aside className="contact-details">
        <div className="contact-item"><Mail size={19}/><div><strong>Email</strong><span>hello@forma.studio</span></div></div>
        <div className="contact-item"><MapPin size={19}/><div><strong>Studio</strong><span>14 Maker&apos;s Lane<br/>London, E2 8HD</span></div></div>
        <div className="contact-item"><Clock size={19}/><div><strong>Hours</strong><span>Monday to Friday<br/>9:00 — 17:30 GMT</span></div></div>
        <p className="muted contact-note">We reply to most messages within one working day.</p>
      </aside>
    </section>
  </main>;
}
