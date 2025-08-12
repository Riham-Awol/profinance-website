import { Shield, FileText, AlertTriangle, CheckCircle } from "lucide-react"
import "./TermsOfService.css"

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: `By accessing and using ProFinance's services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.

These terms constitute a legally binding agreement between you and ProFinance. We reserve the right to modify these terms at any time, and such modifications will be effective immediately upon posting.`,
  },
  {
    title: "2. Services Description",
    content: `ProFinance provides professional financial services including but not limited to:
    
• Tax consultation and preparation
• Financial auditing and review
• Payroll management services
• Bookkeeping and accounting
• Business advisory and consulting

All services are provided by licensed professionals in accordance with applicable laws and professional standards. Service availability may vary by location and client requirements.`,
  },
  {
    title: "3. Client Responsibilities",
    content: `As a client, you agree to:

• Provide accurate, complete, and timely information
• Maintain confidentiality of login credentials
• Comply with all applicable laws and regulations
• Pay fees according to agreed terms
• Notify us promptly of any changes in circumstances
• Cooperate fully during service delivery

Failure to meet these responsibilities may affect our ability to provide services effectively and may result in additional fees or service termination.`,
  },
  {
    title: "4. Professional Standards",
    content: `Our services are provided in accordance with:

• Generally Accepted Accounting Principles (GAAP)
• Professional standards and ethics codes
• Federal, state, and local regulations
• Industry best practices and guidelines

We maintain professional liability insurance and adhere to continuing education requirements to ensure the highest quality of service delivery.`,
  },
  {
    title: "5. Fees and Payment",
    content: `Service fees are based on:

• Complexity and scope of work
• Time required for completion
• Professional expertise required
• Market rates for similar services

Payment terms are specified in individual service agreements. Late payments may incur additional charges. We reserve the right to suspend services for non-payment and to pursue collection of outstanding amounts.`,
  },
  {
    title: "6. Confidentiality",
    content: `We maintain strict confidentiality of all client information in accordance with:

• Professional ethics requirements
• Federal and state privacy laws
• Industry security standards
• Our internal privacy policies

Client information will not be disclosed to third parties except as required by law or with explicit client consent. We implement appropriate security measures to protect confidential information.`,
  },
  {
    title: "7. Limitation of Liability",
    content: `Our liability is limited to the fees paid for the specific service in question. We are not liable for:

• Indirect, consequential, or punitive damages
• Lost profits or business opportunities
• Damages resulting from client's failure to provide accurate information
• Third-party actions or decisions based on our work product

This limitation applies to the fullest extent permitted by law and regardless of the legal theory under which damages are sought.`,
  },
  {
    title: "8. Termination",
    content: `Either party may terminate services with written notice:

• 30 days notice for ongoing services
• Immediate termination for breach of terms
• Completion of current work in progress

Upon termination, you remain responsible for fees incurred through the termination date. We will provide reasonable assistance in transitioning services to another provider.`,
  },
  {
    title: "9. Dispute Resolution",
    content: `Any disputes will be resolved through:

1. Good faith negotiation between parties
2. Mediation if negotiation fails
3. Binding arbitration as final resort

Disputes will be governed by the laws of the state where services are provided. Legal proceedings must be initiated within one year of the dispute arising.`,
  },
  {
    title: "10. General Provisions",
    content: `These terms represent the complete agreement between parties and supersede all prior agreements. If any provision is found unenforceable, the remainder of the terms remain in effect.

We may assign these terms in connection with a merger, acquisition, or sale of assets. You may not assign your rights without our written consent.

These terms are governed by applicable state and federal laws. Any modifications must be in writing and signed by both parties.`,
  },
]

export default function TermsOfService() {
  return (
    <div className="terms-container">
      {/* Hero Section */}
      <section className="terms-hero">
        <div className="terms-hero-background">
          <div className="terms-hero-overlay"></div>
        </div>
        <div className="container">
          <div className="terms-hero-content">
            <div className="terms-hero-icon">
              <FileText size={64} />
            </div>
            <h1 className="terms-hero-title">
              Terms of <span className="title-highlight">Service</span>
            </h1>
            <p className="terms-hero-description">
              Please read these terms carefully as they govern your use of ProFinance services.
            </p>
            <div className="terms-meta">
              <span>Last Updated: January 15, 2024</span>
              <span>Effective Date: January 15, 2024</span>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="terms-notice-section">
        <div className="container">
          <div className="terms-notice">
            <AlertTriangle size={24} />
            <div className="notice-content">
              <h3>Important Notice</h3>
              <p>
                These Terms of Service constitute a legally binding agreement. By using our services, you agree to these
                terms. Please read them carefully and contact us if you have any questions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="terms-content-section">
        <div className="container">
          <div className="terms-content">
            <div className="terms-sidebar">
              <div className="sidebar-content">
                <h3>Quick Navigation</h3>
                <ul className="terms-nav">
                  {sections.map((section, index) => (
                    <li key={index}>
                      <a href={`#section-${index}`} className="nav-link">
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="sidebar-cta">
                  <Shield size={32} />
                  <h4>Questions?</h4>
                  <p>Contact our legal team for clarification on any terms.</p>
                  <button className="sidebar-button">Contact Us</button>
                </div>
              </div>
            </div>

            <div className="terms-main">
              {sections.map((section, index) => (
                <div key={index} id={`section-${index}`} className="terms-section">
                  <h2 className="section-title">{section.title}</h2>
                  <div className="section-content">
                    {section.content.split("\n").map((paragraph, pIndex) => (
                      <p key={pIndex} className="section-paragraph">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Agreement Section */}
      <section className="terms-agreement-section">
        <div className="container">
          <div className="agreement-content">
            <CheckCircle size={48} />
            <h3>Agreement Acknowledgment</h3>
            <p>
              By using ProFinance services, you acknowledge that you have read, understood, and agree to be bound by
              these Terms of Service.
            </p>
            <div className="agreement-buttons">
              <button className="agreement-button-primary">I Understand and Agree</button>
              <button className="agreement-button-secondary">Download PDF Copy</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
