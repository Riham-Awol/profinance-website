// import { Layout } from 'antd';

// const { Footer: AntFooter } = Layout;

// export default function Footer() {
//   return (
//     <AntFooter style={{ background: '#4a4a4a', color: 'white', padding: '2rem 3rem' }}>
//       {/* Container for the four sections */}
//       <div
//         style={{
//           display: 'flex',
//           justifyContent: 'space-between',
//           flexWrap: 'wrap',
//           marginBottom: '2rem',
//           gap: '2rem',
//         }}
//       >
//         {/* About Info */}
//         <div style={{ flex: '1', minWidth: '150px' }}>
//           <h3 style={{ color: '#d4aa00', marginBottom: '1rem' }}>About Info</h3>
//           <p>
//             ProFinance is dedicated to providing top financial services to help you manage your money wisely.
//           </p>
//         </div>

//         {/* Contact Info */}
//         <div style={{ flex: '1', minWidth: '150px' }}>
//           <h3 style={{ color: '#d4aa00', marginBottom: '1rem' }}>Contact Info</h3>
//           <p>Email: support@profinance.com</p>
//           <p>Phone: +1 (555) 123-4567</p>
//           <p>Fax: +1 (555) 765-4321</p>
//         </div>

//         {/* Address */}
//         <div style={{ flex: '1', minWidth: '150px' }}>
//           <h3 style={{ color: '#d4aa00', marginBottom: '1rem' }}>Address</h3>
//           <p>123 Finance St.</p>
//           <p>Money City, CA 90210</p>
//           <p>United States</p>
//         </div>

//         {/* FAQ & Quick Links */}
//         <div style={{ flex: '1', minWidth: '150px' }}>
//           <h3 style={{ color: '#d4aa00', marginBottom: '1rem' }}>FAQ & Quick Links</h3>
//           <p><a href="/faq" style={{ color: 'white', textDecoration: 'underline' }}>FAQ</a></p>
//           <p><a href="/terms" style={{ color: 'white', textDecoration: 'underline' }}>Terms of Service</a></p>
//           <p><a href="/privacy" style={{ color: 'white', textDecoration: 'underline' }}>Privacy Policy</a></p>
//         </div>
//       </div>

//       {/* Bottom copyright with different background */}
//       <div style={{ textAlign: 'center', background: '#3a3a3a', padding: '1rem 0' }}>
//         ProFinance ©{new Date().getFullYear()} All rights reserved
//       </div>
//     </AntFooter>
//   );
// }


// import {
//   Mail,
//   Phone,
//   VoicemailIcon as Fax,
//   MapPin,
//   Facebook,
//   Twitter,
//   Linkedin,
//   Instagram,
//   ArrowRight,
//   Clock,
//   Shield,
//   Award,
// } from "lucide-react"
// import { Link } from "react-router-dom"
// import "./Footer.css"

// const quickLinks = [
//   { name: "FAQ", path: "/faq" },
//   { name: "Terms of Service", path: "/termsOfService" },
//   { name: "Privacy Policy", path: "/privacyPolicy" },
//   { name: "Contact Us", path: "/contact" },
// ]

// const services = [
//   { name: "Tax Consultation", path: "/services#tax-consultation" },
//   { name: "Financial Auditing", path: "/services#financial-auditing" },
//   { name: "Payroll Management", path: "/services#payroll-management" },
//   { name: "Bookkeeping", path: "/services#bookkeeping" },
//   { name: "Business Advisory", path: "/services#business-advisory" },
// ]

// const socialLinks = [
//   { icon: Facebook, href: "https://facebook.com/profinance", label: "Facebook" },
//   { icon: Twitter, href: "https://twitter.com/profinance", label: "Twitter" },
//   { icon: Linkedin, href: "https://linkedin.com/company/profinance", label: "LinkedIn" },
//   { icon: Instagram, href: "https://instagram.com/profinance", label: "Instagram" },
// ]

// export default function Footer() {
//   return (
//     <footer className="footer-container">
//       {/* Main Footer Content */}
//       <div className="footer-main">
//         <div className="footer-content">
//           {/* About Info */}
//           <div className="footer-section">
//             <div className="footer-logo">
//               <div className="logo-icon">
//                 <Award size={32} />
//               </div>
//               <h3 className="footer-title">ProFinance</h3>
//             </div>
//             <p className="footer-description">
//               ProFinance is dedicated to providing top financial services to help you manage your money wisely and
//               achieve your financial goals.
//             </p>
//             <div className="social-links">
//               {socialLinks.map((social, index) => {
//                 const IconComponent = social.icon
//                 return (
//                   <a
//                     key={index}
//                     href={social.href}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="social-link"
//                     aria-label={social.label}
//                   >
//                     <IconComponent size={20} />
//                   </a>
//                 )
//               })}
//             </div>
//           </div>

//           {/* Services */}
//           <div className="footer-section">
//             <h3 className="footer-title">Our Services</h3>
//             <ul className="footer-links">
//               {services.map((service, index) => (
//                 <li key={index} className="footer-link-item">
//                   <Link to={service.path} className="footer-link">
//                     <ArrowRight size={14} />
//                     {service.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Contact Info */}
//           <div className="footer-section">
//             <h3 className="footer-title">Contact Info</h3>
//             <div className="contact-info">
//               <div className="contact-item">
//                 <Mail size={16} />
//                 <span>support@profinance.com</span>
//               </div>
//               <div className="contact-item">
//                 <Phone size={16} />
//                 <span>+1 (555) 123-4567</span>
//               </div>
//               <div className="contact-item">
//                 <Fax size={16} />
//                 <span>+1 (555) 765-4321</span>
//               </div>
//               <div className="contact-item">
//                 <Clock size={16} />
//                 <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
//               </div>
//             </div>

//             <div className="address-section">
//               <h4 className="address-title">
//                 <MapPin size={16} />
//                 Our Office
//               </h4>
//               <div className="address-info">
//                 <p>123 Finance St.</p>
//                 <p>Money City, CA 90210</p>
//                 <p>United States</p>
//               </div>
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div className="footer-section">
//             <h3 className="footer-title">Quick Links</h3>
//             <ul className="footer-links">
//               {quickLinks.map((link, index) => (
//                 <li key={index} className="footer-link-item">
//                   <Link to={link.path} className="footer-link">
//                     <ArrowRight size={14} />
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>

//             <div className="trust-badges">
//               <div className="trust-badge">
//                 <Shield size={20} />
//                 <span>Secure & Confidential</span>
//               </div>
//               <div className="trust-badge">
//                 <Award size={20} />
//                 <span>Licensed Professionals</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Newsletter Section */}
//       <div className="newsletter-section">
//         <div className="newsletter-content">
//           <div className="newsletter-info">
//             <h3>Stay Updated</h3>
//             <p>Subscribe to our newsletter for financial tips and updates</p>
//           </div>
//           <div className="newsletter-form">
//             <input type="email" placeholder="Enter your email address" className="newsletter-input" />
//             <button className="newsletter-button">
//               Subscribe
//               <ArrowRight size={16} />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Copyright */}
//       <div className="footer-bottom">
//         <div className="footer-bottom-content">
//           <div className="copyright">
//             <p>ProFinance ©{new Date().getFullYear()} All rights reserved</p>
//           </div>
//           <div className="footer-bottom-links">
//             <Link to="/privacy-policy" className="bottom-link">
//               Privacy Policy
//             </Link>
//             <span className="separator">•</span>
//             <Link to="/terms-of-service" className="bottom-link">
//               Terms of Service
//             </Link>
//             <span className="separator">•</span>
//             <Link to="/contact" className="bottom-link">
//               Contact
//             </Link>
//           </div>
//         </div>
//       </div>
//     </footer>
//   )
// }


// import {
//   Mail,
//   Phone,
//   VoicemailIcon as Fax,
//   MapPin,
//   Facebook,
//   Twitter,
//   Linkedin,
//   Instagram,
//   ArrowRight,
//   Clock,
//   Shield,
//   Award,
// } from "lucide-react"
// import { Link } from "react-router-dom"
// import "./Footer.css"

// const quickLinks = [
//   { name: "FAQ", path: "/faq" },
//   { name: "Terms of Service", path: "/terms-of-service" },
//   { name: "Privacy Policy", path: "/privacy-policy" },
//   { name: "Contact Us", path: "/contact" },
// ]

// const services = [
//   { name: "Tax Consultation", path: "/services#tax-consultation" },
//   { name: "Financial Auditing", path: "/services#financial-auditing" },
//   { name: "Payroll Management", path: "/services#payroll-management" },
//   { name: "Bookkeeping", path: "/services#bookkeeping" },
//   { name: "Business Advisory", path: "/services#business-advisory" },
// ]

// const socialLinks = [
//   { icon: Facebook, href: "https://facebook.com/profinance", label: "Facebook" },
//   { icon: Twitter, href: "https://twitter.com/profinance", label: "Twitter" },
//   { icon: Linkedin, href: "https://linkedin.com/company/profinance", label: "LinkedIn" },
//   { icon: Instagram, href: "https://instagram.com/profinance", label: "Instagram" },
// ]

// export default function Footer() {
//   return (
//     <footer className="footer-container">
//       {/* Main Footer Content */}
//       <div className="footer-main">
//         <div className="footer-content">
//           {/* About Info */}
//           <div className="footer-section">
//             <div className="footer-logo">
//               <div className="logo-icon">
//                 <Award size={28} /> {/* Smaller icon */}
//               </div>
//               <h3 className="footer-title">ProFinance</h3>
//             </div>
//             <p className="footer-description">
//               ProFinance is dedicated to providing top financial services to help you manage your money wisely and
//               achieve your financial goals.
//             </p>
//             <div className="social-links">
//               {socialLinks.map((social, index) => {
//                 const IconComponent = social.icon
//                 return (
//                   <a
//                     key={index}
//                     href={social.href}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="social-link"
//                     aria-label={social.label}
//                   >
//                     <IconComponent size={18} /> {/* Smaller icon */}
//                   </a>
//                 )
//               })}
//             </div>
//           </div>

          // {/* Services */}
          // {/* <div className="footer-section">
          //   <h3 className="footer-title">Our Services</h3>
          //   <ul className="footer-links">
          //     {services.map((service, index) => (
          //       <li key={index} className="footer-link-item">
          //         <Link to={service.path} className="footer-link">
          //           <ArrowRight size={12} /> 
          //           {service.name}
          //         </Link>
          //       </li>
          //     ))}
          //   </ul>
          // </div> */}

//           {/* Contact Info */}
//           <div className="footer-section">
//             <h3 className="footer-title">Contact Info</h3>
//             <div className="contact-info">
//               <div className="contact-item">
//                 <Mail size={14} /> {/* Smaller icon */}
//                 <span>support@profinance.com</span>
//               </div>
//               <div className="contact-item">
//                 <Phone size={14} /> {/* Smaller icon */}
//                 <span>+1 (555) 123-4567</span>
//               </div>
//               <div className="contact-item">
//                 <Fax size={14} /> {/* Smaller icon */}
//                 <span>+1 (555) 765-4321</span>
//               </div>
//               <div className="contact-item">
//                 <Clock size={14} /> {/* Smaller icon */}
//                 <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
//               </div>
//             </div>

//             <div className="address-section">
//               <h4 className="address-title">
//                 <MapPin size={14} /> {/* Smaller icon */}
//                 Our Office
//               </h4>
//               <div className="address-info">
//                 <p>123 Finance St.</p>
//                 <p>Money City, CA 90210</p>
//                 <p>United States</p>
//               </div>
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div className="footer-section">
//             <h3 className="footer-title">Quick Links</h3>
//             <ul className="footer-links">
//               {quickLinks.map((link, index) => (
//                 <li key={index} className="footer-link-item">
//                   <Link to={link.path} className="footer-link">
//                     <ArrowRight size={12} /> {/* Smaller icon */}
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>

//             <div className="trust-badges">
//               <div className="trust-badge">
//                 <Shield size={18} /> {/* Smaller icon */}
//                 <span>Secure & Confidential</span>
//               </div>
//               <div className="trust-badge">
//                 <Award size={18} /> {/* Smaller icon */}
//                 <span>Licensed Professionals</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Newsletter Section */}
//       <div className="newsletter-section">
//         <div className="newsletter-content">
//           <div className="newsletter-info">
//             <h3>Stay Updated</h3>
//             <p>Subscribe to our newsletter for financial tips and updates</p>
//           </div>
//           <div className="newsletter-form">
//             <input type="email" placeholder="Enter your email address" className="newsletter-input" />
//             <button className="newsletter-button">
//               Subscribe
//               <ArrowRight size={14} /> {/* Smaller icon */}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Copyright */}
//       <div className="footer-bottom">
//         <div className="footer-bottom-content">
//           <div className="copyright">
//             <p>ProFinance ©{new Date().getFullYear()} All rights reserved</p>
//           </div>
//           <div className="footer-bottom-links">
//             <Link to="/privacy-policy" className="bottom-link">
//               Privacy Policy
//             </Link>
//             <span className="separator">•</span>
//             <Link to="/terms-of-service" className="bottom-link">
//               Terms of Service
//             </Link>
//             <span className="separator">•</span>
//             <Link to="/contact" className="bottom-link">
//               Contact
//             </Link>
//           </div>
//         </div>
//       </div>
//     </footer>
//   )
// }


import {
  Mail,
  Phone,
  VoicemailIcon as Fax,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ArrowRight,
  Clock,
  Shield,
  Award,
} from "lucide-react"
import { Link } from "react-router-dom"
import "./Footer.css"

// const quickLinks = [
//   { name: "FAQ", path: "/faq" },
//   { name: "Terms of Service", path: "/termsOfService" },
//   { name: "Privacy Policy", path: "/privacyPolicy" },
//   { name: "Contact Us", path: "/contact" },
// ]
const services = [
  { name: "Tax Consultation", path: "/services#tax-consultation" },
  { name: "Financial Auditing", path: "/services#financial-auditing" },
  { name: "Payroll Management", path: "/services#payroll-management" },
  { name: "Bookkeeping", path: "/services#bookkeeping" },
  { name: "Business Advisory", path: "/services#business-advisory" },
]

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com/profinance", label: "Facebook" },
  { icon: Twitter, href: "https://twitter.com/profinance", label: "Twitter" },
  { icon: Linkedin, href: "https://linkedin.com/company/profinance", label: "LinkedIn" },
  { icon: Instagram, href: "https://instagram.com/profinance", label: "Instagram" },
]

export default function Footer() {
  return (
    <footer className="footer-container">
      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="footer-content">
          {/* About Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <div className="logo-icon">
                <Award size={28} />
              </div>
              <h3 className="footer-title">ProFinance</h3>
            </div>
            <p className="footer-description">
              ProFinance is dedicated to providing top financial services to help you manage your money wisely and
              achieve your financial goals.
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={social.label}
                  >
                    <IconComponent size={18} />
                  </a>
                )
              })}
            </div>
          </div>

 {/* Services */}
          <div className="footer-section">
            <h3 className="footer-title">Services</h3>
            <ul className="footer-links">
              {services.map((link, index) => (
                <li key={index} className="footer-link-item">
                  <Link to={link.path} className="footer-link">
                    <ArrowRight size={12} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>


          {/* Office Address Section (Replaced "Our Services") */}
          <div className="footer-section">
            <h3 className="footer-title">Office Address</h3>
            <div className="address-section-footer">
              <div className="address-title-footer">
                <MapPin size={14} />
                Our Office
              </div>
              <div className="address-info-footer">
                <p>123 Finance St.</p>
                <p>Money City, CA 90210</p>
                <p>United States</p>
              </div>
            </div>
            <div className="trust-badges">
              <div className="trust-badge">
                <Shield size={18} />
                <span>Secure & Confidential</span>
              </div>
              <div className="trust-badge">
                <Award size={18} />
                <span>Licensed Professionals</span>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3 className="footer-title">Contact Info</h3>
            <div className="footer-contact-info">
              <div className="footer-contact-item">
                <Mail size={14} />
                <span>support@profinance.com</span>
              </div>
              <div className="footer-contact-item">
                <Phone size={14} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="footer-contact-item">
                <Fax size={14} />
                <span>+1 (555) 765-4321</span>
              </div>
              <div className="footer-contact-item">
                <Clock size={14} />
                <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>

         
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="newsletter-section">
        <div className="newsletter-content">
          <div className="newsletter-info">
            <h3>Stay Updated</h3>
            <p>Subscribe to our newsletter for financial tips and updates</p>
          </div>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email address" className="newsletter-input" />
            <button className="newsletter-button">
              Subscribe
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <div className="copyright">
            <p>ProFinance ©{new Date().getFullYear()} All rights reserved</p>
          </div>
          <div className="footer-bottom-links">
            <Link to="/privacyPolicy" className="bottom-link">
              Privacy Policy
            </Link>
            <span className="separator">•</span>
            <Link to="/termsOfService" className="bottom-link">
              Terms of Service
            </Link>
            <span className="separator">•</span>
            <Link to="/faq" className="bottom-link">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
