/* Precision Electronics — Terms of Service */
const T_DS = window.PrecisionElectronicsDesignSystem_c79de0;

const TERMS_UPDATED = 'December 22, 2026';

const TERMS_SECTIONS = [
  { h: 'Acceptance of These Terms', p: [
    'These Terms of Service ("Terms") govern your access to and use of the Precision Electronics, Inc. website (the "Site"). By accessing or using the Site, you agree to be bound by these Terms. If you do not agree, please do not use the Site.',
  ]},
  { h: 'About This Website', p: [
    'This Site is provided for general informational purposes about Precision Electronics, Inc. and its products and capabilities. Content on the Site does not constitute an offer to sell, a quotation, or a binding commitment, and product descriptions and specifications are provided for general reference and may change without notice.',
  ]},
  { h: 'Quotations, Orders, and Contracts', p: [
    'Any quotation, order, or sale of products is governed by the separate written terms and conditions agreed between Precision Electronics and the customer, together with the applicable purchase order and any flow-down government contract requirements. Nothing on this Site modifies or supersedes those terms.',
  ]},
  { h: 'Intellectual Property', p: [
    'The Site and its contents — including text, graphics, logos, images, and layout — are owned by or licensed to Precision Electronics, Inc. and are protected by applicable intellectual-property laws. You may view and print pages for your own internal, non-commercial reference. You may not otherwise copy, reproduce, republish, or distribute Site content without our prior written permission.',
  ]},
  { h: 'Export Control Compliance', p: [
    'Precision Electronics is ITAR registered, and its products and technical data may be subject to U.S. export control laws and regulations, including the International Traffic in Arms Regulations (ITAR) and the Export Administration Regulations (EAR). You agree not to use the Site, or any information obtained from it, in violation of applicable export control or sanctions laws, and not to transmit controlled technical data to us through unsecured channels.',
  ]},
  { h: 'Disclaimer of Warranties', p: [
    'The Site and its contents are provided "as is" and "as available," without warranties of any kind, whether express or implied, including any implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the Site will be uninterrupted, error-free, or free of harmful components, or that the information on it is complete, accurate, or current.',
  ]},
  { h: 'Limitation of Liability', p: [
    'To the fullest extent permitted by law, Precision Electronics, Inc. and its officers, employees, and agents will not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or data, arising out of or related to your use of (or inability to use) the Site, even if advised of the possibility of such damages.',
  ]},
  { h: 'Third-Party Links', p: [
    'The Site may contain links to third-party websites or resources. We provide these links for convenience only and are not responsible for the content, policies, or practices of any third-party site.',
  ]},
  { h: 'Governing Law', p: [
    'These Terms are governed by the laws of the State of New York, without regard to its conflict-of-laws principles. Any dispute arising out of or relating to these Terms or the Site will be subject to the exclusive jurisdiction of the state and federal courts located in the State of New York.',
  ]},
  { h: 'Changes to These Terms', p: [
    'We may revise these Terms from time to time. When we do, we will update the "Last updated" date above. Your continued use of the Site after any change constitutes acceptance of the revised Terms.',
  ]},
  { h: 'Contact Us', p: [
    'If you have questions about these Terms, please contact us:',
    'Precision Electronics, Inc. · One Di Tomas Court, Copiague, New York 11726 · Tel: (631) 842-4900 · Email: info@precisionelect.com',
  ]},
];

function LegalDoc({ updated, sections }) {
  return (
    <section className="pe-section">
      <div className="pe-container">
        <div className="reveal" style={{ maxWidth: 760 }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0 0 2.5rem' }}>Last updated: {updated}</p>
          {sections.map((s) => (
            <div key={s.h} style={{ marginBottom: '2.25rem' }}>
              <h2 style={{ margin: '0 0 0.75rem', fontSize: 'var(--h3-size)', fontWeight: 600, letterSpacing: '-0.01em' }}>{s.h}</h2>
              {s.p.map((para, i) => (
                <p key={i} style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', lineHeight: 1.65, margin: i === 0 ? 0 : '0.9rem 0 0' }}>{para}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TermsPage() {
  useReveal();
  return (
    <React.Fragment>
      <NavBar />
      <Hero eyebrow="Legal" title="Terms of Service" minH="42vh" />
      <LegalDoc updated={TERMS_UPDATED} sections={TERMS_SECTIONS} />
      <Footer />
    </React.Fragment>
  );
}
window.Page = TermsPage;
