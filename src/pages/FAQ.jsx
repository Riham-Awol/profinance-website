"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, HelpCircle, Search, Phone, Mail } from "lucide-react"
import "./FAQ.css"

const faqCategories = [
  {
    category: "General Services",
    questions: [
      {
        question: "What services does ProFinance offer?",
        answer:
          "We offer comprehensive financial services including tax consultation, financial auditing, payroll management, bookkeeping, and business advisory services. Each service is tailored to meet your specific needs and requirements.",
      },
      {
        question: "Do you work with both individuals and businesses?",
        answer:
          "Yes, we serve both individual clients and businesses of all sizes, from small startups to large corporations. Our services are customized based on your specific situation and requirements.",
      },
      {
        question: "How do I get started with ProFinance?",
        answer:
          "Simply contact us to schedule a free 30-minute consultation. During this meeting, we'll discuss your needs, explain our services, and create a customized plan for your financial goals.",
      },
      {
        question: "What makes ProFinance different from other firms?",
        answer:
          "Our commitment to personalized service, transparent pricing, certified professionals, and long-term client relationships sets us apart. We focus on building trust and delivering measurable results.",
      },
    ],
  },
  {
    category: "Pricing & Billing",
    questions: [
      {
        question: "How much do your services cost?",
        answer:
          "Our pricing varies based on the complexity and scope of services required. We offer transparent pricing with no hidden fees. Contact us for a detailed quote based on your specific needs.",
      },
      {
        question: "Do you offer payment plans?",
        answer:
          "Yes, we offer flexible payment options including monthly payment plans for ongoing services and installment options for larger projects. We'll work with you to find a payment structure that fits your budget.",
      },
      {
        question: "Is there a minimum commitment period?",
        answer:
          "For ongoing services like bookkeeping and payroll management, we typically recommend a minimum 6-month commitment to ensure consistency. However, we're flexible and can discuss shorter terms based on your needs.",
      },
      {
        question: "Do you charge for consultations?",
        answer:
          "Your first 30-minute consultation is completely free. This allows us to understand your needs and explain how we can help without any obligation on your part.",
      },
    ],
  },
  {
    category: "Tax Services",
    questions: [
      {
        question: "When should I start preparing my taxes?",
        answer:
          "We recommend starting tax preparation as early as January once you receive all necessary documents. Early preparation allows more time for tax planning strategies and ensures you meet all deadlines.",
      },
      {
        question: "What documents do I need for tax preparation?",
        answer:
          "Common documents include W-2s, 1099s, receipts for deductions, previous year's tax return, and any relevant financial statements. We'll provide you with a comprehensive checklist based on your situation.",
      },
      {
        question: "Can you help if I'm audited by the IRS?",
        answer:
          "Yes, we provide full IRS representation and audit support. Our experienced team will handle all communications with the IRS and guide you through the entire audit process.",
      },
      {
        question: "Do you handle state and local taxes?",
        answer:
          "Yes, we handle federal, state, and local tax preparation and planning. Our team stays current with tax laws across multiple jurisdictions to ensure compliance.",
      },
    ],
  },
  {
    category: "Business Services",
    questions: [
      {
        question: "What size businesses do you work with?",
        answer:
          "We work with businesses of all sizes, from sole proprietorships and startups to established corporations. Our services scale to meet your business needs as you grow.",
      },
      {
        question: "Can you help with business formation?",
        answer:
          "Yes, we provide guidance on business structure selection (LLC, Corporation, Partnership) and can assist with the formation process, including obtaining necessary licenses and permits.",
      },
      {
        question: "Do you provide financial statements?",
        answer:
          "Yes, we prepare comprehensive financial statements including balance sheets, income statements, and cash flow statements. These can be prepared monthly, quarterly, or annually based on your needs.",
      },
      {
        question: "Can you help with business loans and financing?",
        answer:
          "We can prepare the financial documentation required for loan applications and provide guidance on improving your financial position to qualify for better financing terms.",
      },
    ],
  },
  {
    category: "Technology & Security",
    questions: [
      {
        question: "How do you protect my financial information?",
        answer:
          "We use bank-level encryption, secure file transfer protocols, and strict access controls. All staff sign confidentiality agreements, and we follow industry best practices for data security.",
      },
      {
        question: "Can I access my information online?",
        answer:
          "Yes, we provide secure client portals where you can access your financial documents, tax returns, and communicate with your dedicated team member safely and conveniently.",
      },
      {
        question: "What software do you use?",
        answer:
          "We use industry-leading software including QuickBooks, Xero, and professional tax preparation software. We can work with your existing systems or recommend the best solutions for your needs.",
      },
      {
        question: "Do you offer remote services?",
        answer:
          "Yes, many of our services can be provided remotely through secure digital platforms. We offer both in-person and virtual meetings to accommodate your preferences and schedule.",
      },
    ],
  },
]

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState("")
  const [openItems, setOpenItems] = useState({})
  const [selectedCategory, setSelectedCategory] = useState("All")

  const toggleItem = (categoryIndex, questionIndex) => {
    const key = `${categoryIndex}-${questionIndex}`
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const filteredCategories = faqCategories.filter((category) => {
    if (selectedCategory !== "All" && category.category !== selectedCategory) {
      return false
    }

    if (searchTerm) {
      return category.questions.some(
        (q) =>
          q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    return true
  })

  const categories = ["All", ...faqCategories.map((cat) => cat.category)]

  return (
    <div className="faq-container">
      {/* Hero Section */}
      <section className="faq-hero">
        <div className="faq-hero-background">
          <div className="faq-hero-overlay"></div>
        </div>
        <div className="container">
          <div className="faq-hero-content">
            <div className="faq-hero-icon">
              <HelpCircle size={64} />
            </div>
            <h1 className="faq-hero-title">
              Frequently Asked <span className="title-highlight">Questions</span>
            </h1>
            <p className="faq-hero-description">
              Find answers to common questions about our services, pricing, and processes. Can't find what you're
              looking for? Contact us directly.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="faq-search-section">
        <div className="container">
          <div className="search-container">
            <div className="search-box">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="category-filters">
              {categories.map((category, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedCategory(category)}
                  className={`category-filter ${selectedCategory === category ? "active" : ""}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="faq-content-section">
        <div className="container">
          {filteredCategories.length === 0 ? (
            <div className="no-results">
              <HelpCircle size={48} />
              <h3>No results found</h3>
              <p>Try adjusting your search terms or browse all categories.</p>
            </div>
          ) : (
            <div className="faq-categories">
              {filteredCategories.map((category, categoryIndex) => (
                <div key={categoryIndex} className="faq-category">
                  <h2 className="category-title">{category.category}</h2>
                  <div className="faq-questions">
                    {category.questions
                      .filter(
                        (q) =>
                          !searchTerm ||
                          q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          q.answer.toLowerCase().includes(searchTerm.toLowerCase()),
                      )
                      .map((faq, questionIndex) => {
                        const key = `${categoryIndex}-${questionIndex}`
                        const isOpen = openItems[key]

                        return (
                          <div key={questionIndex} className="faq-item">
                            <button
                              onClick={() => toggleItem(categoryIndex, questionIndex)}
                              className="faq-question-button"
                            >
                              <span className="faq-question">{faq.question}</span>
                              {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                            </button>

                            {isOpen && (
                              <div className="faq-answer">
                                <p>{faq.answer}</p>
                              </div>
                            )}
                          </div>
                        )
                      })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="faq-cta-section">
        <div className="container">
          <div className="faq-cta-content">
            <h3 className="faq-cta-title">Still Have Questions?</h3>
            <p className="faq-cta-description">
              Our team is here to help. Contact us directly for personalized assistance.
            </p>
            <div className="faq-cta-buttons">
              <button className="cta-button-primary">
                <Phone size={20} />
                Call Us Now
              </button>
              <button className="cta-button-secondary">
                <Mail size={20} />
                Send Email
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
