// import { Typography, Button, Row, Col, Card } from 'antd';
// import { DollarOutlined, RiseOutlined, SolutionOutlined, TeamOutlined } from '@ant-design/icons';

// const { Title, Paragraph } = Typography;

// const cardsData = [
//   {
//     icon: <DollarOutlined style={{ fontSize: 36, color: '#d4aa00' }} />,
//     title: 'Financial Planning',
//     description: 'Tailored financial plans to help you reach your goals.',
//   },
//   {
//     icon: <RiseOutlined style={{ fontSize: 36, color: '#d4aa00' }} />,
//     title: 'Investment Advice',
//     description: 'Smart investment strategies to grow your wealth.',
//   },
//   {
//     icon: <SolutionOutlined style={{ fontSize: 36, color: '#d4aa00' }} />,
//     title: 'Tax Consulting',
//     description: 'Maximize deductions and comply with tax regulations.',
//   },
//   {
//     icon: <TeamOutlined style={{ fontSize: 36, color: '#d4aa00' }} />,
//     title: 'Customer Support',
//     description: 'Professional support to assist you every step of the way.',
//   },
// ];

// export default function Home() {
//   return (
//     <div>
//       {/* Hero section with background image */}
//     <section
//   style={{
//     position: 'relative',
//     backgroundImage:
//       'url("https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1350&q=80")',
//     backgroundSize: 'cover',
//     backgroundPosition: 'center',
//     backgroundRepeat: 'no-repeat',
//     height: '80vh', // you can adjust this height
//     color: 'white',
//     textAlign: 'center',
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     overflow: 'hidden',
//   }}
//   className="fade-in"
// >
//   {/* Full overlay */}
//   <div
//     style={{
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0,
//       backgroundColor: 'rgba(0, 0, 0, 0.55)',
//       zIndex: 1,
//     }}
//   ></div>

//   {/* Content */}
//   <div
//     style={{
//       position: 'relative',
//       zIndex: 2,
//       maxWidth: '600px',
//       padding: '2rem',
//       color: 'white',
//     }}
//   >
//     <Title style={{ color: '#d4aa00' }}>Welcome to ProFinance</Title>
//     <Paragraph style={{ fontSize: '1.25rem' ,color: '#fff'}}>
//       We provide expert accounting solutions for individuals and businesses.
//     </Paragraph>
//     <Button
//       href="/services"
//       size="large"
//       style={{
//         backgroundColor: '#d4aa00',
//         borderColor: '#d4aa00',
//         color: '#000',
//         fontWeight: '600',
//       }}
//       onMouseEnter={(e) => {
//         e.currentTarget.style.backgroundColor = '#b38f00';
//         e.currentTarget.style.borderColor = '#b38f00';
//       }}
//       onMouseLeave={(e) => {
//         e.currentTarget.style.backgroundColor = '#d4aa00';
//         e.currentTarget.style.borderColor = '#d4aa00';
//       }}
//     >
//       View Our Services
//     </Button>
//   </div>
// </section>


//       {/* Cards Section */}
//       <section style={{ padding: '4rem 2rem', background: '#f9f9f9' }}>
//         <Title level={2} style={{ textAlign: 'center', marginBottom: '3rem', color: '#333' }}>
//           Our Services
//         </Title>
//         <Row gutter={[32, 32]} justify="center">
//           {cardsData.map(({ icon, title, description }, i) => (
//             <Col
//               key={i}
//               xs={24}
//               sm={12}
//               md={8}
//               lg={6}
//               style={{ display: 'flex', justifyContent: 'center' }}
//             >
//               <Card
//                 hoverable
//                 style={{ width: 280, borderRadius: '12px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}
//                 className="slide-up"
//               >
//                 <div style={{ textAlign: 'center', marginBottom: '1rem' }}>{icon}</div>
//                 <Card.Meta title={title} description={description} />
//               </Card>
//             </Col>
//           ))}
//         </Row>
//       </section>

//       {/* Optional: Another section with animation */}
//       <section
//         style={{
//           padding: '4rem 2rem',
//           textAlign: 'center',
//           background: 'white',
//           color: '#444',
//           maxWidth: '800px',
//           margin: '0 auto 4rem',
//         }}
//         className="fade-in"
//       >
//         <Title level={3}>Why Choose ProFinance?</Title>
//         <Paragraph>
//           Because we combine professional expertise with personalized care to deliver solutions that work for you.
//         </Paragraph>
//       </section>

//       {/* CSS Animations */}
//       <style>{`
//         /* Fade in animation */
//         .fade-in {
//           animation: fadeIn 1s ease forwards;
//           opacity: 0;
//         }
//         @keyframes fadeIn {
//           to {
//             opacity: 1;
//           }
//         }

//         /* Slide up animation for cards */
//         .slide-up {
//           transform: translateY(20px);
//           opacity: 0;
//           animation: slideUp 0.5s ease forwards;
//           animation-delay: 0.2s;
//         }
//         @keyframes slideUp {
//           to {
//             transform: translateY(0);
//             opacity: 1;
//           }
//         }

//         /* Slight delay for each card to create staggered effect */
//         .slide-up:nth-child(1) { animation-delay: 0.1s; }
//         .slide-up:nth-child(2) { animation-delay: 0.2s; }
//         .slide-up:nth-child(3) { animation-delay: 0.3s; }
//         .slide-up:nth-child(4) { animation-delay: 0.4s; }
//       `}</style>
//     </div>
//   );
// }

import { DollarSign, TrendingUp, FileText, Users, ArrowRight, CheckCircle } from "lucide-react"
import "./Home.css"

const servicesData = [
  {
    icon: DollarSign,
    title: "Financial Planning",
    description: "Tailored financial plans to help you reach your goals and secure your future.",
  },
  {
    icon: TrendingUp,
    title: "Investment Advice",
    description: "Smart investment strategies to grow your wealth with calculated risks.",
  },
  {
    icon: FileText,
    title: "Tax Consulting",
    description: "Maximize deductions and ensure compliance with tax regulations.",
  },
//   {
//     icon: Users,
//     title: "Customer Support",
//     description: "Professional support to assist you every step of the way.",
//   },
]

const features = ["Expert financial advisors", "Personalized solutions", "24/7 customer support", "Proven track record"]

export default function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>

        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="hero-title-highlight">ProFinance</span>
          </h1>

          <p className="hero-description">
            We provide expert accounting solutions and financial guidance for individuals and businesses to achieve
            their financial goals.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">
              View Our Services
              <ArrowRight className="btn-icon" />
            </button>

            <button className="btn-secondary">Get Free Consultation</button>
          </div>
        </div>

        <div className="floating-element floating-element-1"></div>
        <div className="floating-element floating-element-2"></div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Our <span className="title-highlight">Services</span>
            </h2>
            <p className="section-description">
              Comprehensive financial solutions tailored to your unique needs and goals
            </p>
          </div>

          <div className="services-grid">
            {servicesData.map((service, index) => {
              const IconComponent = service.icon
              return (
                <div key={index} className="service-card" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="service-icon">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="home-why-choose-section">
        <div className="container">
          <div className="home-why-choose-grid">
            <div className="home-why-choose-content">
              <h3 className="home-why-choose-title">
                Why Choose <span className="title-highlight">ProFinance?</span>
              </h3>
              <p className="home-why-choose-description">
                We combine professional expertise with personalized care to deliver solutions that work specifically for
                you and your unique financial situation.
              </p>

              <div className="home-features-list">
                {features.map((feature, index) => (
                  <div key={index} className="home-feature-item" style={{ animationDelay: `${index * 0.1}s` }}>
                    <CheckCircle className="home-feature-icon" size={24} />
                    <span className="home-feature-text">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="stats-card">
              <div className="stats-content">
                <div className="main-stat">
                  <div className="stat-number">15+</div>
                  <div className="stat-label">Years of Experience</div>
                </div>

                <div className="stats-grid">
                  <div className="stat-item">
                    <div className="stat-value">500+</div>
                    <div className="stat-desc">Happy Clients</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-value">98%</div>
                    <div className="stat-desc">Success Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h3 className="cta-title">Ready to Transform Your Financial Future?</h3>
            <p className="cta-description">
              Get started today with a free consultation and discover how we can help you achieve your financial goals.
            </p>

            <button className="cta-button">
              Schedule Free Consultation
              <ArrowRight className="btn-icon" />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
