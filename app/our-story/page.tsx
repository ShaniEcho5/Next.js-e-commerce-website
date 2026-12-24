import Link from "next/link";
import { ArrowRight, Leaf, Hammer, Clock } from "lucide-react";

export const metadata = { title: "Our Story — Echo Ecom | Purpose-Driven E-Commerce", description: "Echo Ecom was built on one belief: the things we live with should earn their place. See how that philosophy shapes every product we curate and sell." };

export default function OurStoryPage() {
  return <main>
    <section className="page-head"><div className="container"><p className="eyebrow">THE ECHO ECOM POINT OF VIEW</p><h1>Less, but <em>better.</em></h1><p className="muted">We believe the things we live with should earn their place.</p></div></section>

    <section className="section container story-split">
      <div className="story-copy">
        <h2>How we choose</h2>
        <p>Every piece in our collection starts with a simple question: will this still feel right in five years? If the answer is no, it doesn&apos;t make the cut.</p>
        <p>We look for honest materials, useful design and the kind of details that reveal themselves slowly — the weight of a handle, the way a glaze catches light, a seam that sits exactly where it should.</p>
        <p className="muted">That means we carry fewer things. We think that&apos;s the point.</p>
      </div>
      <div className="story-visual"><img src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=85" alt="A warm, considered workspace"/></div>
    </section>

    <section className="section container">
      <div className="value-grid">
        <div className="value-card"><Leaf size={22}/><strong>Honest materials</strong><p>Natural fibres, solid woods and finishes that age gracefully rather than wear out.</p></div>
        <div className="value-card"><Hammer size={22}/><strong>Considered making</strong><p>Produced in small runs by makers who care about the details nobody photographs.</p></div>
        <div className="value-card"><Clock size={22}/><strong>Built to stay</strong><p>Designed for the long middle of a product&apos;s life, not just the first week.</p></div>
      </div>
    </section>
      <section className="story container" id="packaging">
      <p className="eyebrow">THOUGHTFUL FROM THE INSIDE OUT</p>
      <h2>Less waste.<br/><em>More care.</em></h2>
      <p>Every order ships in recyclable, plastic-free packaging sized to fit — no oversized boxes, no unnecessary filler. We use soy-based inks, compostable mailers and FSC-certified card so your unboxing doesn&apos;t cost the earth.</p>
      <p><Link className="btn btn-dark" href="/shop">Shop sustainably <ArrowRight size={17}/></Link></p>
    </section>


    <section className="story container" id="story">
      <p className="eyebrow">A MORE MINDFUL HOME</p>
      <h2>Small details.<br/><em>Big difference.</em></h2>
      <p>Bring a little more intention to the spaces and rituals that make up your day.</p>
      <p><Link className="btn btn-dark" href="/shop">Explore the collection <ArrowRight size={17}/></Link></p>
    </section>
  </main>;
}
