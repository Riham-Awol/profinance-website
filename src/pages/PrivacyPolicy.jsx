import { Shield, Lock, Eye, Database, UserCheck } from "lucide-react"
import "./PrivacyPolicy.css"

const privacySections = [
  {
    icon: Database,
    title: "1. Information We Collect",
    content: `We collect information necessary to provide our financial services:

Personal Information:
• Name, address, phone number, email address
• Social Security Number and tax identification numbers
• Date of birth and employment information
• Financial account information and transaction data

Business Information:
• Business name, structure, and registration details
• Financial statements and accounting records
• Employee information for payroll services
• Tax records and compliance documentation

Technical Information:
• IP address and device information
• Browser type and operating system
• Usage patterns and service interactions
• Cookies and similar tracking technologies`,
  },
  {
    icon: Eye,
    title: "2. How We Use Your Information",
    content: `Your information is used exclusively for legitimate business purposes:

Service Delivery:
• Preparing tax returns and financial statements
• Processing payroll and managing employee records
• Conducting financial audits and reviews
• Providing business advisory services

Legal Compliance:
• Meeting regulatory reporting requirements
• Responding to government inquiries
• Maintaining professional licensing standards
• Preventing fraud and ensuring security

Communication:
• Sending service-related notifications
• Providing updates on tax law changes
• Scheduling appointments and consultations
• Delivering requested information and reports`,
  },
  {
    icon: UserCheck,
    title: "3. Information Sharing",
    content: `We maintain strict confidentiality and limit information sharing:

Authorized Disclosures:
• With your explicit written consent
• To government agencies as required by law
• To professional service providers under confidentiality agreements
• In response to valid legal process or court orders

Service Providers:
• Cloud storage and backup services
• Software vendors for accounting and tax preparation
• Professional liability insurance carriers
• Legal counsel and compliance consultants

We never sell, rent, or trade your personal information to third parties for marketing purposes. All service providers are bound by confidentiality agreements and security requirements.`,
  },
  {
    icon: Lock,
    title: "4. Data Security",
    content: `We implement comprehensive security measures:

Technical Safeguards:
• Bank-level encryption for data transmission
• Secure servers with access controls
• Regular security audits and vulnerability assessments
• Multi-factor authentication for system access

Physical Security:
• Locked filing cabinets for paper documents
• Restricted access to office areas
• Secure disposal of confidential documents
• Video surveillance and alarm systems

Administrative Controls:
• Employee background checks and training
• Confidentiality agreements for all staff
• Regular security policy updates
• Incident response procedures

Despite these measures, no system is completely secure. We continuously monitor and improve our security practices to protect your information.`,
  },
  {
    icon: Shield,
    title: "5. Your Privacy Rights",
    content: `You have important rights regarding your personal information:

Access Rights:
• Request copies of your personal information
• Review how your information is being used
• Obtain information about data sharing practices
• Access your account information online

Control Rights:
• Correct inaccurate or incomplete information
• Request deletion of certain personal data
• Opt out of non-essential communications
• Restrict certain uses of your information

Portability Rights:
• Receive your data in a structured format
• Transfer information to another service provider
• Request electronic copies of your records
• Maintain copies for your own records

To exercise these rights, contact our Privacy Officer using the information provided below. We will respond to requests within 30 days and may require identity verification.`,
  },
]

const dataRetention = [
  {
    category: "Tax Records",
    period: "7 years after filing",
    reason: "IRS audit requirements",
  },
  {
    category: "Financial Statements",
    period: "7 years from creation",
    reason: "Professional standards",
  },
  {
    category: "Payroll Records",
    period: "4 years minimum",
    reason: "Department of Labor requirements",
  },
  {
    category: "Client Communications",
    period: "3 years from last contact",
    reason: "Business continuity",
  },
  {
    category: "Marketing Data",
    period: "Until opt-out request",
    reason: "Ongoing communication",
  },
]

export default function PrivacyPolicy() {
  return (
    <div className="privacy-container">
      {/* Hero Section */}
      <section className="privacy-hero">
        <div className="privacy-hero-background">
          <div className="privacy-hero-overlay"></div>
        </div>
        <div className="container">
          <div className="privacy-hero-content">
            <div className="privacy-hero-icon">
              <Shield size={64} />
            </div>
            <h1 className="privacy-hero-title">
              Privacy <span className="title-highlight">Policy</span>
            </h1>
            <p className="privacy-hero-description">
              Your privacy is fundamental to our relationship. Learn how we protect and handle your personal
              information.
            </p>
            <div className="privacy-meta">
              <span>Last Updated: January 15, 2024</span>
              <span>Effective Date: January 15, 2024</span>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Commitment */}
      <section className="privacy-commitment-section">
        <div className="container">
          <div className="commitment-content">
            <h2 className="commitment-title">Our Privacy Commitment</h2>
            <p className="commitment-description">
              At ProFinance, we understand that your financial information is highly sensitive and personal. We are
              committed to maintaining the highest standards of privacy protection and will never compromise the
              confidentiality of your information.
            </p>
            <div className="commitment-features">
              <div className="feature-item">
                <Lock size={24} />
                <span>Bank-Level Security</span>
              </div>
              <div className="feature-item">
                <Shield size={24} />
                <span>Professional Standards</span>
              </div>
              <div className="feature-item">
                <UserCheck size={24} />
                <span>Your Rights Protected</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Sections */}
      <section className="privacy-content-section">
        <div className="container">
          {privacySections.map((section, index) => {
            const IconComponent = section.icon
            return (
              <div key={index} className="privacy-section">
                <div className="section-header">
                  <div className="section-icon">
                    <IconComponent size={32} />
                  </div>
                  <h2 className="section-title">{section.title}</h2>
                </div>
                <div className="section-content">
                  {section.content.split("\n").map((paragraph, pIndex) => (
                    <p key={pIndex} className="section-paragraph">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Data Retention Table */}
      <section className="retention-section">
        <div className="container">
          <h2 className="retention-title">Data Retention Periods</h2>
          <p className="retention-description">
            We retain your information only as long as necessary for business and legal purposes:
          </p>

          <div className="retention-table">
            <div className="table-header">
              <div className="header-cell">Data Category</div>
              <div className="header-cell">Retention Period</div>
              <div className="header-cell">Legal Basis</div>
            </div>
            {dataRetention.map((item, index) => (
              <div key={index} className="table-row">
                <div className="table-cell">{item.category}</div>
                <div className="table-cell">{item.period}</div>
                <div className="table-cell">{item.reason}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="privacy-contact-section">
        <div className="container">
          <div className="contact-content">
            <h3 className="contact-title">Privacy Questions or Concerns?</h3>
            <p className="contact-description">
              Our Privacy Officer is available to address any questions about how we handle your information.
            </p>

            <div className="contact-info">
              <div className="contact-item">
                <strong>Privacy Officer:</strong> Sarah Johnson, CPA
              </div>
              <div className="contact-item">
                <strong>Email:</strong> privacy@profinance.com
              </div>
              <div className="contact-item">
                <strong>Phone:</strong> +1 (555) 123-4567 ext. 101
              </div>
              <div className="contact-item">
                <strong>Mail:</strong> 123 Financial District, New York, NY 10004
              </div>
            </div>

            <div className="contact-buttons">
              <button className="contact-button-primary">Contact Privacy Officer</button>
              <button className="contact-button-secondary">Download Privacy Policy</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
