/* Precision Electronics — About / Company History */
const A_DS = window.PrecisionElectronicsDesignSystem_c79de0;
const { Button: AButton, Card: ACard } = A_DS;

function AboutHistory() {
  const facts = [
    ['Founded', 'February 1959'],
    ['Ownership', 'Independent since 1985'],
    ['CAGE Code', '13483'],
    ['Location', 'Copiague, New York'],
    ['Markets', 'Military \u00b7 Aerospace \u00b7 Industrial'],
  ];
  return (
    <section className="pe-section">
      <div className="pe-container">
        <div className="pe-contact-grid">
          <div className="reveal">
            <p className="pe-eyebrow ink">Our Company</p>
            <h2 style={{ margin: '0.9rem 0 0', fontSize: 'clamp(1.9rem, 3.4vw, 2.6rem)', lineHeight: 1.05, letterSpacing: '-0.01em' }}>Over 60 years of custom magnetics</h2>
            <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', lineHeight: 1.7, marginTop: '1.5rem', display: 'grid', gap: '1.25rem' }}>
              <p style={{ margin: 0 }}>Precision Electronics was founded in February 1959 and has been manufacturing consistent, quality products for our military, aerospace, and commercial customers for over 60 years. Current ownership has been in place since 1985.</p>
              <p style={{ margin: 0 }}>Since its founding, the company&rsquo;s focus has been the manufacture of transformers, magnetic components &mdash; reactors, inductors and R.F. coils &mdash; and electronic assemblies for the Department of Defense and its various prime contractors.</p>
              <p style={{ margin: 0 }}>Precision has developed a strong relationship with all branches of the military and maintains a detailed database of manufacturing specifications for tens of thousands of spare parts manufactured to support the Warfighter.</p>
              <p style={{ margin: 0 }}>Recent years have seen an expansion in our supported products to include CNC-machined plastics and metals, electronic hardware and various components across a wide range of federal supply classes.</p>
            </div>
          </div>
          <div className="reveal d1">
            <ACard variant="inverse" padding="lg">
              <p className="pe-eyebrow">At a glance</p>
              <div style={{ marginTop: '1.25rem', display: 'grid', gap: 'var(--space-4)' }}>
                {facts.map(([k, v]) => (
                  <div key={k} style={{ borderTop: '1px solid var(--border-inverse)', paddingTop: 'var(--space-4)' }}>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-inverse-secondary)', marginBottom: '0.25rem' }}>{k}</div>
                    <div style={{ color: '#fff', fontSize: 'var(--text-lg)' }}>{v}</div>
                  </div>
                ))}
              </div>
            </ACard>
          </div>
        </div>
      </div>
    </section>
  );
}

function CertificationDocs() {
  return (
    <section className="pe-section" style={{ background: 'var(--surface-panel)' }}>
      <div className="pe-container">
        <div className="reveal" style={{ maxWidth: 640 }}>
          <p className="pe-eyebrow ink">Certifications</p>
          <h2 style={{ margin: '0.9rem 0 0', fontSize: 'clamp(1.7rem, 3vw, 2.3rem)', lineHeight: 1.08, letterSpacing: '-0.01em' }}>Certification documents</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', margin: '1.1rem 0 0', lineHeight: 1.55 }}>
            Precision Electronics maintains an ISO 9001:2015 quality system and is registered under the Joint Certification Program (JCP) and ITAR. Our current certificate is available for your records.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', marginTop: '2rem' }}>
            <AButton as="a" href="assets/iso-9001-certificate.pdf" target="_blank" rel="noopener" variant="primary" size="lg" iconLeft={<Icon name="file-text" size={18} />}>View ISO 9001 Certificate (PDF)</AButton>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '1.5rem 0 0', lineHeight: 1.6 }}>
            ISO 9001:2015 (QAS International, Cert. US3620) &middot; ITAR Registered (M23380) &middot; JCP Registered (DD Form 2345) &middot; CAGE 13483
          </p>
        </div>
      </div>
    </section>
  );
}

function AboutPage() {
  useReveal();
  return (
    <React.Fragment>
      <NavBar active="about" />
      <Hero
        eyebrow="Our Company"
        title="About Precision Electronics"
        lead="Custom transformers and magnetics for military, aerospace and industrial programs &mdash; engineered and built in Copiague, New York since 1959."
        bgImage="assets/hero-jet.jpg"
      />
      <AboutHistory />
      <CertificationDocs />
      <CtaBanner />
      <Footer />
    </React.Fragment>
  );
}
window.Page = AboutPage;
