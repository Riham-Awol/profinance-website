// import { Typography, List } from 'antd';

// const services = [
//   'Tax Consultation',
//   'Financial Auditing',
//   'Payroll Management',
//   'Bookkeeping',
//   'Business Advisory',
// ];

// export default function Services() {
//   return (
//     <div>
//       <Typography.Title level={2}>Our Services</Typography.Title>
//       <List
//         bordered
//         dataSource={services}
//         renderItem={item => <List.Item>{item}</List.Item>}
//       />
//     </div>
//   );
// }


import {
  Calculator,
  FileSearch,
  Users,
  BookOpen,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Clock,
  Shield,
  Award,
} from "lucide-react"
import "./Services.css"

const servicesData = [
  {
    icon: Calculator,
    title: "Tax Consultation",
    description: "Expert tax planning and preparation services to minimize your tax liability and ensure compliance.",
    features: [
      "Individual & Business Tax Preparation",
      "Tax Planning & Strategy",
      "IRS Representation",
      "Tax Audit Support",
      "Quarterly Tax Estimates",
    ],
    price: "Starting at $299",
    popular: false,
  },
  {
    icon: FileSearch,
    title: "Financial Auditing",
    description:
      "Comprehensive financial audits to ensure accuracy, compliance, and transparency in your financial records.",
    features: [
      "Financial Statement Audits",
      "Internal Control Reviews",
      "Compliance Auditing",
      "Risk Assessment",
      "Audit Report Preparation",
    ],
    price: "Starting at $2,500",
    popular: true,
  },
  {
    icon: Users,
    title: "Payroll Management",
    description:
      "Complete payroll solutions to streamline your employee compensation and ensure regulatory compliance.",
    features: [
      "Payroll Processing",
      "Tax Withholding & Filing",
      "Direct Deposit Setup",
      "Employee Benefits Administration",
      "Payroll Reporting",
    ],
    price: "Starting at $150/month",
    popular: false,
  },
  {
    icon: BookOpen,
    title: "Bookkeeping",
    description:
      "Professional bookkeeping services to maintain accurate financial records and support business decisions.",
    features: [
      "Daily Transaction Recording",
      "Bank Reconciliation",
      "Accounts Payable/Receivable",
      "Financial Statement Preparation",
      "Monthly Financial Reports",
    ],
    price: "Starting at $200/month",
    popular: false,
  },
  {
    icon: TrendingUp,
    title: "Business Advisory",
    description: "Strategic business consulting to help you make informed decisions and achieve sustainable growth.",
    features: [
      "Financial Planning & Analysis",
      "Cash Flow Management",
      "Business Valuation",
      "Strategic Planning",
      "Performance Optimization",
    ],
    price: "Starting at $500",
    popular: false,
  },
]

const processSteps = [
  {
    step: "01",
    title: "Initial Consultation",
    description: "We start with a comprehensive discussion to understand your specific needs and financial goals.",
  },
  {
    step: "02",
    title: "Custom Strategy",
    description: "Our experts develop a tailored approach that aligns with your business objectives and requirements.",
  },
  {
    step: "03",
    title: "Implementation",
    description: "We execute the plan with precision, keeping you informed throughout the entire process.",
  },
  {
    step: "04",
    title: "Ongoing Support",
    description: "Continuous monitoring and support to ensure optimal results and adapt to changing needs.",
  },
]

const whyChooseUs = [
  {
    icon: Award,
    title: "Certified Professionals",
    description: "Our team consists of CPAs and certified financial experts with years of experience.",
  },
  {
    icon: Shield,
    title: "Secure & Confidential",
    description: "Your financial data is protected with bank-level security and strict confidentiality protocols.",
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "We understand deadlines matter and consistently deliver services on time, every time.",
  },
]

export default function Services() {
  return (
    <div className="services-container">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="services-hero-background">
          <div className="services-hero-overlay"></div>
        </div>
        <div className="container">
          <div className="services-hero-content">
            <h1 className="services-hero-title">
              Our <span className="title-highlight">Services</span>
            </h1>
            <p className="services-hero-description">
              Comprehensive financial solutions designed to meet your unique needs and help you achieve your business
              and personal financial goals.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              What We <span className="title-highlight">Offer</span>
            </h2>
            <p className="section-description">
              Professional financial services tailored to your specific requirements
            </p>
          </div>

          <div className="services-grid">
            {servicesData.map((service, index) => {
              const IconComponent = service.icon
              return (
                <div
                  key={index}
                  className={`service-card ${service.popular ? "service-card-popular" : ""}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {service.popular && <div className="popular-badge">Most Popular</div>}

                  <div className="service-header">
                    <div className="service-icon">
                      <IconComponent size={32} />
                    </div>
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-description">{service.description}</p>
                  </div>

                  <div className="service-features">
                    <ul className="features-list">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="feature-item">
                          <CheckCircle size={16} className="feature-check" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="service-footer">
                    <div className="service-price">{service.price}</div>
                    <button className="service-button">
                      Get Started
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Our <span className="title-highlight">Process</span>
            </h2>
            <p className="section-description">A streamlined approach to delivering exceptional financial services</p>
          </div>

          <div className="process-grid">
            {processSteps.map((step, index) => (
              <div key={index} className="process-card" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="process-step">{step.step}</div>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-description">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Why Choose <span className="title-highlight">ProFinance?</span>
            </h2>
            <p className="section-description">
              The advantages that set us apart from other financial service providers
            </p>
          </div>

          <div className="why-choose-grid">
            {whyChooseUs.map((item, index) => {
              const IconComponent = item.icon
              return (
                <div key={index} className="why-choose-card" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="why-choose-icon">
                    <IconComponent size={40} />
                  </div>
                  <h3 className="why-choose-title">{item.title}</h3>
                  <p className="why-choose-description">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta-section">
        <div className="container">
          <div className="services-cta-content">
            <h3 className="services-cta-title">Ready to Get Started?</h3>
            <p className="services-cta-description">
              Contact us today for a free consultation and discover how our services can benefit your business.
            </p>
            <div className="services-cta-buttons">
              <button className="cta-button-primary">
                Schedule Consultation
                <ArrowRight size={20} />
              </button>
              <button className="cta-button-secondary">View Pricing Details</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
