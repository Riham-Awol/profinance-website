// import { Typography } from 'antd';

// export default function About() {
//   return (
//     <div>
//       <Typography.Title level={2}>About Us</Typography.Title>
//       <Typography.Paragraph>
//         ProFinance is an experienced team of financial professionals committed to delivering transparent and effective accounting services.
//       </Typography.Paragraph>
//     </div>
//   );
// }

import { Award, Target, Heart, CheckCircle, TrendingUp, Shield, Clock } from "lucide-react"
import "./About.css"

const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "CEO & Senior Financial Advisor",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
    description: "15+ years in financial planning with expertise in investment strategies and wealth management.",
  },
  {
    name: "Michael Chen",
    role: "Tax Specialist",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    description:
      "CPA with deep knowledge in tax optimization and regulatory compliance for businesses and individuals.",
  },
  {
    name: "Emily Rodriguez",
    role: "Investment Analyst",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
    description: "Market analysis expert specializing in portfolio management and risk assessment strategies.",
  },
//   {
//     name: "David Thompson",
//     role: "Business Consultant",
//     image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
//     description: "Helping businesses optimize their financial operations and achieve sustainable growth.",
//   },
]

const values = [
  {
    icon: Shield,
    title: "Trust & Transparency",
    description:
      "We believe in complete transparency in all our dealings and building long-term trust with our clients.",
  },
  {
    icon: Target,
    title: "Results-Driven",
    description: "Our focus is on delivering measurable results that help you achieve your financial objectives.",
  },
  {
    icon: Heart,
    title: "Client-Centric",
    description:
      "Every solution is tailored to your unique needs and circumstances, putting you at the center of everything we do.",
  },
//   {
//     icon: TrendingUp,
//     title: "Innovation",
//     description: "We leverage the latest financial tools and strategies to provide cutting-edge solutions.",
//   },
]

const achievements = [
  { number: "15+", label: "Years of Experience" },
  { number: "500+", label: "Happy Clients" },
  { number: "98%", label: "Client Satisfaction" },
  { number: "$50M+", label: "Assets Managed" },
]

const milestones = [
  { year: "2008", event: "ProFinance Founded", description: "Started with a vision to democratize financial planning" },
  { year: "2012", event: "Expanded Services", description: "Added investment advisory and tax consulting services" },
  {
    year: "2016",
    event: "Digital Transformation",
    description: "Launched online platform for better client experience",
  },
  { year: "2020", event: "Award Recognition", description: "Received 'Best Financial Advisory Firm' award" },
  { year: "2023", event: "500+ Clients", description: "Reached milestone of serving over 500 satisfied clients" },
]

export default function About() {
  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-background">
          <div className="about-hero-overlay"></div>
        </div>
        <div className="container">
          <div className="about-hero-content">
            <h1 className="about-hero-title">
              About <span className="title-highlight">ProFinance</span>
            </h1>
            <p className="about-hero-description">
              We are an experienced team of financial professionals committed to delivering transparent and effective
              accounting services that help you build a secure financial future.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">
                <Target size={48} />
              </div>
              <h3 className="mission-title">Our Mission</h3>
              <p className="mission-description">
                To empower individuals and businesses with expert financial guidance, innovative solutions, and
                personalized service that drives long-term financial success and peace of mind.
              </p>
            </div>

            <div className="mission-card">
              <div className="mission-icon">
                <Award size={48} />
              </div>
              <h3 className="mission-title">Our Vision</h3>
              <p className="mission-description">
                To be the most trusted financial advisory firm, known for our integrity, expertise, and commitment to
                helping clients achieve their financial dreams and secure their future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Our <span className="title-highlight">Values</span>
            </h2>
            <p className="section-description">
              The principles that guide everything we do and shape our relationships with clients
            </p>
          </div>

          <div className="values-grid">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <div key={index} className="value-card" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="value-icon">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Meet Our <span className="title-highlight">Team</span>
            </h2>
            <p className="section-description">Experienced professionals dedicated to your financial success</p>
          </div>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="team-image">
                  <img src={member.image || "/placeholder.svg"} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-description">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="achievements-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Our <span className="title-highlight">Achievements</span>
            </h2>
            <p className="section-description">Numbers that reflect our commitment to excellence and client success</p>
          </div>

          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <div key={index} className="achievement-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="achievement-number">{achievement.number}</div>
                <div className="achievement-label">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Our <span className="title-highlight">Journey</span>
            </h2>
            <p className="section-description">Key milestones in our growth and commitment to serving clients</p>
          </div>

          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className="timeline-item" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="timeline-marker">
                  <Clock size={20} />
                </div>
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <h3 className="timeline-event">{milestone.event}</h3>
                  <p className="timeline-description">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta-section">
        <div className="container">
          <div className="about-cta-content">
            <h3 className="about-cta-title">Ready to Work With Us?</h3>
            <p className="about-cta-description">
              Join hundreds of satisfied clients who trust ProFinance with their financial future.
            </p>
            <button className="about-cta-button">
              Get Started Today
              <CheckCircle className="btn-icon" />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
