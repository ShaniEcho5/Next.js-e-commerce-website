export const metadata = {
  title: "Holiday Gift Guide",
  description: "Explore our curated holiday gift guide for the perfect gifts."
};

export default function Page() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap"
      />

      <main style={{ paddingTop: '80px', backgroundColor: '#FEFCFA' }}>
        {/* Section 1 */}
        <section
          style={{
            backgroundColor: '#FEFCFA',
            padding: '120px 0',
            maxWidth: '1280px',
            margin: '0 auto',
            textAlign: 'center'
          }}
        >
          <h1 style={{ fontSize: '56px', color: '#2D5A3D', fontFamily: '"Playfair Display", serif' }}>
            Holiday Gift Guide
          </h1>
          <p style={{ color: '#1A1A1A', fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: '18px' }}>
            Skip the stress and scroll straight to something perfect — our editors have curated the season's best gifts across every category and budget.
            From stocking stuffers under $25 to luxury gifts they'll cherish for years, every pick has been tested and approved by our team.
            Free shipping, easy returns, and holiday delivery guaranteed on orders placed before the deadline.
            New gifts added weekly all season long — bookmark this page and check back often.
          </p>
          <a
            href="#"
            style={{
              backgroundColor: '#C0392B',
              color: '#FFFFFF',
              borderRadius: '8px',
              padding: '14px 32px',
              fontWeight: '700',
              cursor: 'pointer',
              textDecoration: 'none',
              display: 'inline-block',
              marginTop: '24px'
            }}
          >
            Explore the Gift Guide
          </a>
        </section>

        {/* Section 2 */}
        <section
          style={{
            backgroundColor: '#F5F1ED',
            padding: '120px 0',
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <div style={{ flex: '1' }}>
            {/* Placeholder for Image */}
            <div style={{ height: '200px', backgroundColor: '#E8E4E0', marginBottom: '16px' }}></div>
          </div>
          <div style={{ flex: '1', paddingLeft: '32px' }}>
            <h2 style={{ fontSize: '40px', color: '#2D5A3D', fontFamily: '"Playfair Display", serif' }}>
              Find the Perfect Gift — Without the Stress
            </h2>
            <h3 style={{ fontSize: '28px', color: '#1A1A1A', fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
              Handpicked by Real People, Not Algorithms
            </h3>
            <p style={{ color: '#1A1A1A', fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: '18px' }}>
              Holiday shopping should feel exciting, not exhausting. We've done the browsing, comparing, and second-guessing so you don't have to. Every item in our 2025 Holiday Gift Guide has been carefully selected for its quality, uniqueness, and ability to make someone's face light up on the big day.
              Our team personally reviewed hundreds of products and narrowed it down to the very best — the gifts that spark genuine delight.
              Whether you're shopping for your partner, your parents, your best friend, or the coworker whose name you drew in Secret Santa, you'll find something perfect here.
              Browse by category, filter by price range, or scroll through our top picks — however you shop, we've made it effortless.
              Every product ships directly to your door with tracking and easy returns, so you can shop with complete confidence.
            </p>
          </div>
        </section>

        {/* Section 3 */}
        <section
          style={{
            backgroundColor: '#FEFCFA',
            padding: '120px 0',
            maxWidth: '1280px',
            margin: '0 auto'
          }}
        >
          <h2 style={{ fontSize: '40px', color: '#2D5A3D', fontFamily: '"Playfair Display", serif', textAlign: 'center' }}>
            Holiday Shopping Doesn't Have to Be Overwhelming
          </h2>
          <h3 style={{ fontSize: '28px', color: '#1A1A1A', fontFamily: '"Plus Jakarta Sans", sans-serif', textAlign: 'center' }}>
            Too Many Choices, Too Little Time
          </h3>
          <p style={{ color: '#1A1A1A', fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: '18px', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            You've been there: forty browser tabs open, a cart full of maybes, and a creeping sense that nothing feels quite right. Mass-market gift lists recycle the same predictable suggestions year after year. You want to give something that actually means something — but finding it shouldn't require a part-time job.
            The average holiday shopper spends over 15 hours browsing before making a purchase — that's time you could spend actually enjoying the season.
            Generic gifts — the candles, the gift cards, the socks — are easy defaults, but they rarely create a memorable moment.
            Without a trusted source to narrow down the options, holiday shopping becomes an exercise in decision fatigue rather than generosity.
            Our gift guide exists to solve exactly this problem: fewer options, better options, zero regret.
          </p>
        </section>

        {/* Add more sections as per the provided plan */}

        {/* FAQ Section */}
        <section
          style={{
            backgroundColor: '#FEFCFA',
            padding: '120px 0',
            maxWidth: '1280px',
            margin: '0 auto'
          }}
        >
          <h2 style={{ fontSize: '40px', color: '#2D5A3D', fontFamily: '"Playfair Display", serif', textAlign: 'center' }}>
            Frequently Asked Questions
          </h2>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ borderBottom: '1px solid #E8E4E0', padding: '16px 0' }}>
              <summary style={{ fontWeight: 'bold', fontSize: '1.05rem', cursor: 'pointer' }}>What is included in the 2025 Holiday Gift Guide?</summary>
              <p style={{ color: '#1A1A1A', fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: '16px' }}>
                The guide includes curated product recommendations across multiple categories: Gifts for Her, Gifts for Him, Gifts for Kids & Teens, Stocking Stuffers Under $25, Host & Hostess Gifts, and Premium Luxury Gifts. Each category features products that our editorial team has personally reviewed for quality, design, and gift-worthiness. We update the guide weekly throughout the season with new arrivals and restocked favorites.
              </p>
            </div>
            <div style={{ borderBottom: '1px solid #E8E4E0', padding: '16px 0' }}>
              <summary style={{ fontWeight: 'bold', fontSize: '1.05rem', cursor: 'pointer' }}>When is the shipping deadline for holiday delivery?</summary>
              <p style={{ color: '#1A1A1A', fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: '16px' }}>
                [PLACEHOLDER: Insert specific shipping deadlines for standard, expedited, and express options.] We recommend ordering early for the widest product selection. All orders include real-time tracking so you'll know exactly when your gift will arrive. If a product is at risk of not arriving in time, we'll flag it at checkout so there are no surprises.
              </p>
            </div>
            {/* More FAQ items continue */}
          </div>
        </section>

        {/* JSON-LD Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What is included in the 2025 Holiday Gift Guide?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "The guide includes curated product recommendations across multiple categories: Gifts for Her, Gifts for Him, Gifts for Kids & Teens, Stocking Stuffers Under $25, Host & Hostess Gifts, and Premium Luxury Gifts. Each category features products that our editorial team has personally reviewed for quality, design, and gift-worthiness. We update the guide weekly throughout the season with new arrivals and restocked favorites."
                }
              },
              {
                "@type": "Question",
                "name": "When is the shipping deadline for holiday delivery?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "[PLACEHOLDER: Insert specific shipping deadlines for standard, expedited, and express options.] We recommend ordering early for the widest product selection. All orders include real-time tracking so you'll know exactly when your gift will arrive. If a product is at risk of not arriving in time, we'll flag it at checkout so there are no surprises."
                }
              },
              {
                "@type": "Question",
                "name": "Can I return a gift if the recipient doesn't like it?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "We want every gift to be perfect, but we understand that sometimes things don't work out. All products purchased through our Holiday Gift Guide can be returned within 30 days of delivery for a full refund or exchange. Returns are free — we provide a prepaid shipping label. Gift recipients can also initiate returns directly without involving the gift-giver. [PLACEHOLDER: Add link to full return policy.]"
                }
              },
              // More schema items continue
            ]
          })}
        </script>
      </main>
    </>
  );
}