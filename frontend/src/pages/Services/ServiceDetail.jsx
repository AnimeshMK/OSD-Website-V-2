import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle, Clock, Users, Send, ArrowRight } from "lucide-react";
import "./service-detail.css";

const servicesData = [
  {
    id: 0,
    title: 'CTF BUILDING & HOSTING',
    description:
      'Design and hosting of real-world Capture The Flag challenges based on offensive security scenarios, attack methodologies, and practical exploitation techniques.',
    techs: ['Real-World Scenarios', 'Attack Simulation', 'Hands-on Challenges'],
    fullDetails: {
      overview: 'Our CTF (Capture The Flag) services provide immersive cybersecurity challenges that simulate real-world attack scenarios. Perfect for training, competitions, and community engagement.',
      features: [
        'Custom challenge design based on real vulnerabilities',
        'Web-based CTF platform with real-time scoring',
        'Attack methodology training and guidance',
        'Hands-on exploitation exercises',
        'Detailed writeups and solutions'
      ],
      duration: '2-4 weeks for custom challenge design',
      audience: 'Students, Security Professionals, Corporate Teams',
      pricing: 'Custom quotes available'
    }
  },
  {
    id: 1,
    title: 'OFFENSIVE SECURITY TRAINING',
    description:
      'Hands-on offensive security training programs focused on attacker mindset and real-world workflows.',
    techs: [
      '1 Month — Fundamentals',
      '3 Months — Practical Exploitation',
      '6 Months — Advanced Research'
    ],
    fullDetails: {
      overview: 'Comprehensive offensive security training from beginner to advanced levels. Learn hands-on penetration testing, exploitation, and adversarial techniques used by real attackers.',
      features: [
        'Live instructor-led training sessions',
        'Hands-on lab environments with vulnerable systems',
        'Real-world case studies and attack scenarios',
        'Industry-standard tools and frameworks',
        'Certificate of completion upon successful completion'
      ],
      duration: '1 Month, 3 Months, or 6 Months programs',
      audience: 'Security enthusiasts, IT professionals, ethical hackers',
      pricing: 'Starting from ₹15,000 per month'
    }
  },
  {
    id: 2,
    title: 'RESEARCH & DEVELOPMENT',
    description:
      'Offensive security research covering vulnerabilities, attack vectors, product concepts, and emerging threat techniques.',
    techs: ['Vulnerability Research', 'Attack Vectors', 'Security Innovation'],
    fullDetails: {
      overview: 'Cutting-edge security research and development services. We uncover vulnerabilities, analyze attack vectors, and develop innovative security solutions.',
      features: [
        'Zero-day vulnerability research',
        'Threat intelligence gathering and analysis',
        'Security tool development and customization',
        'Attack vector analysis and documentation',
        'Research paper publication support'
      ],
      duration: 'Project-based (typically 2-6 months)',
      audience: 'Security researchers, Enterprise organizations',
      pricing: 'Custom enterprise quotes'
    }
  },
  {
    id: 3,
    title: 'FREE WORKSHOPS',
    description:
      'Community-driven cybersecurity workshops focused on practical offensive security learning and awareness.',
    techs: ['Live Workshops', 'Hands-on Labs', 'Community Learning'],
    fullDetails: {
      overview: 'Regular free workshops for the community to learn cybersecurity basics and advanced techniques. Building awareness and fostering a security-conscious community.',
      features: [
        'Monthly workshop series on trending topics',
        'Live coding and hands-on demonstrations',
        'Q&A sessions with industry experts',
        'Resource materials and tools provided',
        'Networking opportunities with security professionals'
      ],
      duration: '2-3 hours per workshop',
      audience: 'Community members, students, professionals',
      pricing: 'Completely Free'
    }
  },
  {
    id: 4,
    title: 'PENETRATION TESTING & VA',
    description:
      'Ethical penetration testing and vulnerability assessments based on realistic attacker behavior and structured methodologies.',
    techs: ['Manual Testing', 'Adversary Simulation', 'Security Assessment'],
    fullDetails: {
      overview: 'Professional penetration testing and vulnerability assessment services using industry best practices and methodologies.',
      features: [
        'Comprehensive network penetration testing',
        'Web application security assessments',
        'Social engineering and phishing simulations',
        'Detailed vulnerability reports with remediation',
        'Post-assessment consultation and support'
      ],
      duration: '1-4 weeks depending on scope',
      audience: 'Enterprise, Government, Financial institutions',
      pricing: 'Custom enterprise quotes'
    }
  },
  {
    id: 5,
    title: 'SECURITY TOOL DEVELOPMENT',
    description:
      'Development of custom offensive security tools for research, automation, and practical security testing.',
    techs: ['Automation Tools', 'Research Utilities', 'Custom Frameworks'],
    fullDetails: {
      overview: 'Custom security tool development tailored to specific organizational needs. From automated testing frameworks to specialized exploitation tools.',
      features: [
        'Bespoke tool development and customization',
        'Integration with existing security infrastructure',
        'Automation framework development',
        'Technical documentation and training',
        'Ongoing support and updates'
      ],
      duration: '2-8 weeks depending on complexity',
      audience: 'Security teams, Organizations, Enterprises',
      pricing: 'Custom enterprise quotes'
    }
  },
  {
    id: 6,
    title: 'EXPERT SESSIONS',
    description:
      'Industry-led expert sessions covering real attack case studies and advanced cybersecurity concepts.',
    techs: ['Case Studies', 'Technical Talks', 'Advanced Concepts'],
    fullDetails: {
      overview: 'Learn directly from cybersecurity experts with real-world experience. In-depth discussions on advanced topics and real attack case studies.',
      features: [
        'Expert-led technical sessions',
        'Real attack case study analysis',
        'Q&A with seasoned professionals',
        'Advanced concept deep-dives',
        'Recorded sessions available for replay'
      ],
      duration: '1-2 hours per session',
      audience: 'Security professionals, Advanced learners',
      pricing: 'Free for community members'
    }
  },
  {
    id: 7,
    title: 'SHADOW CORPS PROGRAM',
    description:
      'Campus ambassador program focused on community building, cybersecurity awareness, and leadership development.',
    techs: ['Community Leadership', 'Campus Outreach', 'Security Advocacy'],
    fullDetails: {
      overview: 'Join our ambassador program to promote cybersecurity awareness on campus and develop leadership skills while building an engaged security community.',
      features: [
        'Leadership and mentorship training',
        'Event organization support',
        'Marketing and outreach materials',
        'Career guidance and opportunities',
        'Exclusive member benefits and perks'
      ],
      duration: 'Year-round program with flexible commitment',
      audience: 'College students, Tech enthusiasts',
      pricing: 'Completely Free'
    }
  }
];

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const serviceIndex = parseInt(id);

  const service = servicesData[serviceIndex];

  if (!service) {
    return (
      <motion.div className="service-detail-page">
        <div className="not-found">
          <h1>Service Not Found</h1>
          <button onClick={() => navigate("/services")}>Back to Services</button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div className="service-detail-page">
      <button className="back-button" onClick={() => navigate("/services")}>
        <ArrowLeft size={20} /> Back to Services
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="detail-container"
      >
        <div className="detail-header-section">
          <div className="custom-section-header">
            <div className="header-tag-box">
              <span className="header-tag">[ OFFENSIVE SECURITY ]</span>
            </div>
            <div className="header-main-title">
              <div className="accent-line left"></div>
              <h1>{service.title}</h1>
              <div className="accent-line right"></div>
            </div>
          </div>
          <p className="detail-description">{service.description}</p>
        </div>

        <div className="detail-content">
          <div className="detail-section">
            <h2>📋 Overview</h2>
            <p>{service.fullDetails.overview}</p>
          </div>

          <div className="detail-section">
            <h2>✨ Key Features</h2>
            <ul className="features-list">
              {service.fullDetails.features.map((feature, idx) => (
                <li key={idx}>
                  <CheckCircle size={20} />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="detail-grid">
            <div className="detail-section info-card">
              <div className="info-header">
                <Clock size={24} />
                <h3>Duration</h3>
              </div>
              <p>{service.fullDetails.duration}</p>
            </div>

            <div className="detail-section info-card">
              <div className="info-header">
                <Users size={24} />
                <h3>Audience</h3>
              </div>
              <p>{service.fullDetails.audience}</p>
            </div>

            <div className="detail-section info-card">
              <div className="info-header">
                <h3>💰 Pricing</h3>
              </div>
              <p>{service.fullDetails.pricing}</p>
            </div>
          </div>

          <div className="detail-section">
            <h2>🔧 Technologies & Keywords</h2>
            <div className="tech-group">
              {service.techs.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="cta-section">
            </div>
 <div className="know-more-redirect-section">
            <div className="redirect-content">
              <h2>Ready to Get Started?</h2>
              <p>Submit your enquiry and our team will connect with you within 24 hours to discuss how this service can meet your specific needs.</p>
              <motion.button
                className="redirect-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(`/enquiry-terminal/${serviceIndex}`)}
              >
                <Send size={20} />
                PROCEED TO ENQUIRY TERMINAL
                <ArrowRight size={20} />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
