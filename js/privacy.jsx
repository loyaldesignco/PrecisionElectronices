/* Precision Electronics — Privacy Policy */
const P_DS = window.PrecisionElectronicsDesignSystem_c79de0;

const PRIVACY_UPDATED = 'December 22, 2026';

const PRIVACY_SECTIONS = [
  { h: 'Overview', p: [
    'Precision Electronics, Inc. ("Precision Electronics," "we," "us," or "our") respects your privacy. This Privacy Policy explains what information we collect through this website, how we use it, and the choices available to you. Our website is an informational site for a manufacturer of custom transformers and magnetics; it does not sell products online and does not host contact or lead-capture forms.',
  ]},
  { h: 'Information We Collect', p: [
    'We collect very little information through this website. We do not require you to create an account, and we do not operate online forms.',
    'Information you provide directly: If you contact us by email or telephone using the details on this site, we receive the information you choose to share — such as your name, company, email address, telephone number, and the details of your inquiry or project.',
    'Information collected automatically: Our web host and content-delivery providers may automatically log standard technical information, such as your IP address, browser type, device information, and the pages you request. This information is used to operate, secure, and maintain the website. This site loads a small number of open-source software libraries from third-party content-delivery networks; your browser contacts those networks to retrieve those files, and they may log your IP address as part of delivering them.',
  ]},
  { h: 'Cookies', p: [
    'This website does not use advertising, marketing, or cross-site tracking cookies. We do not use the website to build advertising profiles or to sell personal information.',
  ]},
  { h: 'How We Use Information', p: [
    'We use the information described above to respond to your inquiries and provide quotes, to fulfill and support orders and customer relationships, to operate and secure the website, to maintain business records, and to comply with our legal, contractual, quality, and export-control obligations.',
  ]},
  { h: 'How We Share Information', p: [
    'We do not sell your personal information. We may share information with service providers who support our business (for example, web hosting, email, and IT services), with our customers and prime contractors as needed to perform work, and with government agencies or other parties where required by law, regulation, legal process, or to protect our rights.',
  ]},
  { h: 'Export Control', p: [
    'Precision Electronics is ITAR registered and works extensively with the U.S. Department of Defense and its prime contractors. Certain technical information and communications may be subject to U.S. export control laws and regulations, including the International Traffic in Arms Regulations (ITAR) and the Export Administration Regulations (EAR). Please do not send controlled technical data through unsecured channels without first confirming an appropriate method with us.',
  ]},
  { h: 'Data Security', p: [
    'We maintain reasonable administrative, technical, and physical safeguards designed to protect the information we hold. No method of transmission or storage is completely secure, however, and we cannot guarantee absolute security.',
  ]},
  { h: 'Data Retention', p: [
    'We retain information for as long as needed to fulfill the purposes described in this policy and to meet our legal, contractual, quality, and record-keeping obligations.',
  ]},
  { h: 'Your Choices', p: [
    'If you have contacted us and would like to review, correct, or request deletion of the information you provided, please contact us using the details below and we will respond consistent with applicable law.',
  ]},
  { h: "Children's Privacy", p: [
    'This website is intended for business and professional audiences and is not directed to children, and we do not knowingly collect personal information from children.',
  ]},
  { h: 'Changes to This Policy', p: [
    'We may update this Privacy Policy from time to time. When we do, we will revise the "Last updated" date above. Your continued use of the website after any change indicates your acceptance of the updated policy.',
  ]},
  { h: 'Contact Us', p: [
    'If you have questions about this Privacy Policy, please contact us:',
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

function PrivacyPage() {
  useReveal();
  return (
    <React.Fragment>
      <NavBar />
      <Hero eyebrow="Legal" title="Privacy Policy" minH="42vh" />
      <LegalDoc updated={PRIVACY_UPDATED} sections={PRIVACY_SECTIONS} />
      <Footer />
    </React.Fragment>
  );
}
window.LegalDoc = LegalDoc;
window.Page = PrivacyPage;
