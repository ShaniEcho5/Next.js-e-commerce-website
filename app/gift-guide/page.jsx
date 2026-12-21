export const metadata = {
  title: "Gift Guide: Considered Gifts for the Home",
  description: "Explore our curated selection of considered home gifts, perfect for any occasion. Discover unique, thoughtful gifts that reflect personal style and bring joy to daily routines."
};

export default function Page() {
  return (
    <main style={{ paddingTop: "80px", backgroundColor: "#F5F0EB", color: "#2C2C2C", fontFamily: "Inter, sans-serif" }}>
      <section style={{ background: "linear-gradient(180deg, #4A2C2A 0%, #3D2826 100%)", padding: "64px 0", textAlign: "center", minHeight: "520px" }}>
        <h1 style={{ color: "#FFFFFF", fontSize: "2.8rem", fontWeight: "800", fontFamily: "Inter, sans-serif" }}>Gift Guide: Considered Gifts for the Home</h1>
        <p style={{ fontSize: "1.2rem", color: "#FFFFFF" }}>Discover unique gifts that bring joy and style to any home.</p>
        <button style={{ backgroundColor: "#4A2C2A", color: "#FFFFFF", borderRadius: "8px", padding: "14px 32px", fontWeight: "700", cursor: "pointer", textDecoration: "none", display: "inline-block", marginTop: "20px" }}>Shop Now</button>
      </section>

      <section style={{ backgroundColor: "#F5F0EB", padding: "64px 0", margin: "0 auto", maxWidth: "1100px" }}>
        <p style={{ fontFamily: "Inter, sans-serif" }}>
          Our gift guide offers a curated selection of considered home gifts designed to delight and inspire. Whether you're shopping for a cozy homebody or someone who loves to entertain, our collection includes handpicked items that reflect personal style and bring lasting joy. From artisan decor to functional tools, each piece is selected for its craftsmanship and thoughtful design.
        </p>
      </section>

      <section style={{ backgroundColor: "rgba(74, 44, 42, 0.06)", padding: "64px 0", margin: "0 auto", maxWidth: "1100px" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "700", color: "#4A2C2A", marginBottom: "16px", fontFamily: "Inter, sans-serif" }}>Gift Categories</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
          <div style={{ backgroundColor: "#FFFFFF", boxShadow: "0 2px 12px rgba(0,0,0,0.08)", borderRadius: "12px", padding: "28px", width: "30%", boxSizing: "border-box" }}>
            <h3 style={{ fontSize: "1.25rem", fontWeight: "600", fontFamily: "Inter, sans-serif" }}>🕯 Candles</h3>
            <p style={{ fontFamily: "Inter, sans-serif" }}>Explore our range of hand-poured candles that bring warmth and fragrance to any space.</p>
          </div>
          <div style={{ backgroundColor: "#FFFFFF", boxShadow: "0 2px 12px rgba(0,0,0,0.08)", borderRadius: "12px", padding: "28px", width: "30%", boxSizing: "border-box" }}>
            <h3 style={{ fontSize: "1.25rem", fontWeight: "600", fontFamily: "Inter, sans-serif" }}>📚 Books</h3>
            <p style={{ fontFamily: "Inter, sans-serif" }}>Curated books that inspire and entertain, perfect for the avid reader or coffee table.</p>
          </div>
          <div style={{ backgroundColor: "#FFFFFF", boxShadow: "0 2px 12px rgba(0,0,0,0.08)", borderRadius: "12px", padding: "28px", width: "30%", boxSizing: "border-box" }}>
            <h3 style={{ fontSize: "1.25rem", fontWeight: "600", fontFamily: "Inter, sans-serif" }}>🍶 Ceramics</h3>
            <p style={{ fontFamily: "Inter, sans-serif" }}>Handmade ceramic pieces that add a touch of elegance and charm to any home.</p>
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: "#F5F0EB", padding: "64px 0", margin: "0 auto", maxWidth: "1100px" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "700", color: "#4A2C2A", marginBottom: "16px", fontFamily: "Inter, sans-serif" }}>Why Choose Us?</h2>
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
          <div style={{ flex: "1", padding: "16px" }}>
            <span style={{ fontSize: "1.5rem" }}>⏱</span>
            <h3 style={{ fontSize: "1.25rem", fontWeight: "600", fontFamily: "Inter, sans-serif" }}>Fast Delivery</h3>
            <p style={{ fontFamily: "Inter, sans-serif" }}>Receive your gifts quickly with our expedited shipping options.</p>
          </div>
          <div style={{ flex: "1", padding: "16px" }}>
            <span style={{ fontSize: "1.5rem" }}>🌿</span>
            <h3 style={{ fontSize: "1.25rem", fontWeight: "600", fontFamily: "Inter, sans-serif" }}>Eco-Friendly</h3>
            <p style={{ fontFamily: "Inter, sans-serif" }}>We prioritize sustainable practices in our sourcing and packaging.</p>
          </div>
          <div style={{ flex: "1", padding: "16px" }}>
            <span style={{ fontSize: "1.5rem" }}>💌</span>
            <h3 style={{ fontSize: "1.25rem", fontWeight: "600", fontFamily: "Inter, sans-serif" }}>Personal Touch</h3>
            <p style={{ fontFamily: "Inter, sans-serif" }}>Each gift comes with a personalized message and elegant wrapping.</p>
          </div>
          <div style={{ flex: "1", padding: "16px" }}>
            <span style={{ fontSize: "1.5rem" }}>🔄</span>
            <h3 style={{ fontSize: "1.25rem", fontWeight: "600", fontFamily: "Inter, sans-serif" }}>Easy Returns</h3>
            <p style={{ fontFamily: "Inter, sans-serif" }}>Hassle-free returns and exchanges for your peace of mind.</p>
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: "rgba(74, 44, 42, 0.06)", padding: "64px 0", margin: "0 auto", maxWidth: "1100px" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "700", color: "#4A2C2A", marginBottom: "16px", fontFamily: "Inter, sans-serif" }}>Serving Areas</h2>
        <p style={{ fontFamily: "Inter, sans-serif" }}>
          We proudly serve the following areas: [Area 1], [Area 2], [Area 3]. Our gifts are available for delivery in these locations, ensuring a swift and seamless experience.
        </p>
        <button style={{ backgroundColor: "#4A2C2A", color: "#FFFFFF", borderRadius: "8px", padding: "14px 32px", fontWeight: "700", cursor: "pointer", textDecoration: "none", display: "inline-block", marginTop: "20px" }}>Find Our Location</button>
      </section>

      <section style={{ backgroundColor: "#F5F0EB", padding: "64px 0", margin: "0 auto", maxWidth: "1100px" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "700", color: "#4A2C2A", marginBottom: "16px", fontFamily: "Inter, sans-serif" }}>How It Works</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
          <div style={{ flex: "1", padding: "16px" }}>
            <h3 style={{ fontSize: "1.25rem", fontWeight: "600", fontFamily: "Inter, sans-serif" }}>1. Browse Collection</h3>
            <p style={{ fontFamily: "Inter, sans-serif" }}>Explore our curated selection of gifts and find the perfect match.</p>
          </div>
          <div style={{ flex: "1", padding: "16px" }}>
            <h3 style={{ fontSize: "1.25rem", fontWeight: "600", fontFamily: "Inter, sans-serif" }}>2. Place Order</h3>
            <p style={{ fontFamily: "Inter, sans-serif" }}>Order your gifts online with ease, with options for personalization.</p>
          </div>
          <div style={{ flex: "1", padding: "16px" }}>
            <h3 style={{ fontSize: "1.25rem", fontWeight: "600", fontFamily: "Inter, sans-serif" }}>3. Enjoy & Gift</h3>
            <p style={{ fontFamily: "Inter, sans-serif" }}>Receive beautifully wrapped gifts ready to be given and enjoyed.</p>
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: "rgba(74, 44, 42, 0.06)", padding: "64px 0", margin: "0 auto", maxWidth: "1100px" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "700", color: "#4A2C2A", marginBottom: "16px", fontFamily: "Inter, sans-serif" }}>Insurance & Pricing</h2>
        <p style={{ fontFamily: "Inter, sans-serif" }}>
          We offer transparent pricing with no hidden fees. Check your coverage with most major insurance providers or explore self-pay options.
        </p>
        <button style={{ backgroundColor: "#4A2C2A", color: "#FFFFFF", borderRadius: "8px", padding: "14px 32px", fontWeight: "700", cursor: "pointer", textDecoration: "none", display: "inline-block", marginTop: "20px" }}>Check Your Coverage</button>
      </section>

      <section style={{ backgroundColor: "#F5F0EB", padding: "64px 0", margin: "0 auto", maxWidth: "1100px" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "700", color: "#4A2C2A", marginBottom: "16px", fontFamily: "Inter, sans-serif" }}>Frequently Asked Questions</h2>
        <div style={{ borderBottom: "1px solid #eee", padding: "16px 0" }}>
          <p style={{ fontWeight: "bold", fontSize: "1.05rem", fontFamily: "Inter, sans-serif" }}>What are considered home gifts?</p>
          <p style={{ fontFamily: "Inter, sans-serif" }}>Considered home gifts are items selected with intention and care. Rather than grabbing a generic gift card, a considered gift reflects the recipient's lifestyle and personal style. Our collection includes hand-poured candles, ceramic desk organizers, artisan home decor, and quality tools for creative makers. Each item is chosen for its craftsmanship, usefulness, and ability to bring lasting enjoyment to the recipient's daily routine.</p>
        </div>
        {/* Repeat similar structure for remaining FAQs */}
      </section>

      <section style={{ backgroundColor: "#4A2C2A", padding: "64px 0", margin: "0 auto", maxWidth: "1100px", color: "#FFFFFF" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "700", fontFamily: "Inter, sans-serif" }}>Visit Our Lab</h2>
        <p style={{ fontFamily: "Inter, sans-serif" }}>Address details here</p>
        <button style={{ backgroundColor: "#FFFFFF", color: "#4A2C2A", borderRadius: "8px", padding: "14px 32px", fontWeight: "700", cursor: "pointer", textDecoration: "none", display: "inline-block", marginTop: "20px" }}>Book Your Test Today</button>
      </section>

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalClinic",
          "name": "Gift Guide: Considered Gifts for the Home",
          "description": "",
          "url": "/gift-guide"
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What are considered home gifts?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Considered home gifts are items selected with intention and care. Rather than grabbing a generic gift card, a considered gift reflects the recipient's lifestyle and personal style. Our collection includes hand-poured candles, ceramic desk organizers, artisan home decor, and quality tools for creative makers. Each item is chosen for its craftsmanship, usefulness, and ability to bring lasting enjoyment to the recipient's daily routine."
              }
            }
            // Add remaining FAQ items in a similar fashion
          ]
        })}
      </script>
    </main>
  );
}