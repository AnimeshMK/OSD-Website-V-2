import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bug, Lock, FileCode, Server, Database, Shield,
  Clock, User, ArrowRight
} from "lucide-react";
import "./services.css";

/* ================= THEMED HEADERS ================= */
const SectionHeader = ({ tag, title }) => (
  <div className="custom-section-header">
    <div className="header-tag-box">
      <span className="header-tag">[ {tag} ]</span>
    </div>
    <div className="header-main-title">
      <div className="accent-line left"></div>
      <h2>{title}</h2>
      <div className="accent-line right"></div>
    </div>
  </div>
);

/* ================= DATA: TOP SERVICES ================= */
const services = [
  {
    title: 'CTF BUILDING & HOSTING',
    description:
      'Design and hosting of real-world Capture The Flag challenges based on offensive security scenarios, attack methodologies, and practical exploitation techniques.',
    techs: ['Real-World Scenarios', 'Attack Simulation', 'Hands-on Challenges']
  },

  {
    title: 'OFFENSIVE SECURITY TRAINING',
    description:
      'Hands-on offensive security training programs focused on attacker mindset and real-world workflows.',
    techs: [
      '1 Month — Fundamentals',
      '3 Months — Practical Exploitation',
      '6 Months — Advanced Research'
    ]
  },

  {
    title: 'RESEARCH & DEVELOPMENT',
    description:
      'Offensive security research covering vulnerabilities, attack vectors, product concepts, and emerging threat techniques.',
    techs: ['Vulnerability Research', 'Attack Vectors', 'Security Innovation']
  },

  {
    title: 'FREE WORKSHOPS',
    description:
      'Community-driven cybersecurity workshops focused on practical offensive security learning and awareness.',
    techs: ['Live Workshops', 'Hands-on Labs', 'Community Learning']
  },

  {
    title: 'PENETRATION TESTING & VA',
    description:
      'Ethical penetration testing and vulnerability assessments based on realistic attacker behavior and structured methodologies.',
    techs: ['Manual Testing', 'Adversary Simulation', 'Security Assessment']
  },

  {
    title: 'SECURITY TOOL DEVELOPMENT',
    description:
      'Development of custom offensive security tools for research, automation, and practical security testing.',
    techs: ['Automation Tools', 'Research Utilities', 'Custom Frameworks']
  },

  {
    title: 'EXPERT SESSIONS',
    description:
      'Industry-led expert sessions covering real attack case studies and advanced cybersecurity concepts.',
    techs: ['Case Studies', 'Technical Talks', 'Advanced Concepts']
  },

  {
    title: 'SHADOW CORPS PROGRAM',
    description:
      'Campus ambassador program focused on community building, cybersecurity awareness, and leadership development.',
    techs: ['Community Leadership', 'Campus Outreach', 'Security Advocacy']
  }
]


/* ================= DATA: INTERACTIVE TOOLS ================= */
const toolsData = [
  { 
    id: 0, 
    name: "NETRECON", 
    icon: Server, 
    color: "#22c55e",
    description: "Enterprise-grade network reconnaissance and asset discovery engine.",
    stack: ["Python", "Nmap", "PostgreSQL"],
    telemetry: { speed: 92, accuracy: 88 }
  },
  { 
    id: 1, 
    name: "CRYPTOVAULT", 
    icon: Lock, 
    color: "#f59e0b",
    description: "Enterprise-grade secure credential and secrets management with zero-knowledge architecture.",
    stack: ["Go", "React", "Redis"],
    telemetry: { security: 84, uptime: 91 }
  },
  { 
    id: 2, 
    name: "EXPLOITDB", 
    icon: FileCode, 
    color: "#3b82f6",
    description: "Local synchronized mirror of the most advanced exploit payloads and CVE documentation.",
    stack: ["Ruby", "Metasploit", "SQLite"],
    telemetry: { database: 95, sync: 99 }
  },
  { 
    id: 3, 
    name: "VULNSCAN", 
    icon: Bug, 
    color: "#ef4444",
    description: "Automated vulnerability assessment suite for cloud and on-prem infrastructure.",
    stack: ["Python", "Docker", "Go"],
    telemetry: { coverage: 87, threats: 94 }
  }
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(1);
  const navigate = useNavigate();
  const activeTool = toolsData[activeIndex];
  const rotationAngle = (activeIndex * -30);

  return (
    <div className="services-page">
      
      {/* SEGREGATION: OUR SERVICES */}
      <div className="snap-section services-section-wrapper">
        <section className="services-hero">
        </section>

        <SectionHeader tag="OPERATIONAL LOG" title="OUR SERVICES" />

        <section className="services-grid" id="our-services">
          {services.map((s, i) => (
            <motion.div
              key={i}
              className="service-card"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="service-content">

                <h3>{s.title}</h3>

                <p>{s.description}</p>

                <div className="tech-group">
                  {s.techs.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <button 
                  className="service-link"
                  onClick={() => navigate(`/services/${i}`)}
                >
                  Explore →
                </button>

              </div>
            </motion.div>
          ))}
        </section>
      </div>


      {/* SEGREGATION: OUR TOOLS */}
      <div className="snap-section tools-section-wrapper">
        <SectionHeader tag="THREAT INTELLIGENCE" title="OUR TOOLS" />

        <section className="tools-interactive-section" id="our-tools">
          <div className="interactive-container">
            <div className="wheel-wrapper">
              <motion.div 
                className="rotating-wheel"
                animate={{ rotate: rotationAngle }}
                transition={{ type: "spring", stiffness: 40, damping: 14 }}
              >
                {toolsData.map((tool, index) => (
                  <div 
                    key={tool.id}
                    className={`wheel-item ${index === activeIndex ? 'active' : ''}`}
                    style={{ 
                      transform: `rotate(${index * 30}deg) translateX(300px)`,
                      "--tool-theme": tool.color 
                    }}
                    onClick={() => setActiveIndex(index)}
                  >
                    <div className="item-content" style={{ transform: `rotate(-${index * 30}deg)` }}>
                      <tool.icon size={20} className="wheel-icon" />
                      <span className="wheel-label">{tool.name}</span>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div 
                key={activeIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="tool-detail-card"
                style={{ "--accent-color": activeTool.color }}
              >
                <div className="detail-header">
                  <div className="detail-icon-box" style={{ borderColor: activeTool.color }}>
                    {React.createElement(activeTool.icon, { size: 32, color: activeTool.color })}
                  </div>
                  <div className="detail-title-area">
                    <h2>{activeTool.name}</h2>
                    <div className="status-badge">● MODULE ACTIVE</div>
                  </div>
                </div>
                <div className="detail-body">
                  <label>↴ OVERVIEW</label>
                  <p>{activeTool.description}</p>
                  <div className="stats-grid">
                    <div className="stack-section">
                      <label>CORE STACK</label>
                      <div className="tag-group">
                        {activeTool.stack.map(t => <span key={t} className="tech-tag">{t}</span>)}
                      </div>
                    </div>
                    <div className="telemetry-section">
                      <label>TELEMETRY</label>
                      {Object.entries(activeTool.telemetry).map(([k, v]) => (
                        <div className="progress-row" key={k}>
                          <div className="progress-bar">
                            <motion.div className="progress-fill" initial={{ width: 0 }} animate={{ width: `${v}%` }} />
                          </div>
                          <span className="progress-val">{v}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="detail-footer">
                  <button className="btn-execute" style={{ background: activeTool.color }}>KNOW MORE <ArrowRight size={18}/></button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </div>
    </div>
  );
}