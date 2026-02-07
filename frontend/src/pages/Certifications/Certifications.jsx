import React from "react";
import { motion } from "framer-motion";
import { Shield, Award, Terminal, Code, Cpu, Search } from "lucide-react";
import "./certifications.css";

const certs = [
  {
    title: "OSCP",
    fullName: "Offensive Security Certified Professional",
    issuer: "OffSec",
    status: "VERIFIED",
    id: "OS-101-2345",
    tags: ["Pen-Testing", "Network Admin"],
    icon: <Terminal size={24} />,
    color: "#dc2626"
  },
  {
    title: "OSWE",
    fullName: "Offensive Security Web Expert",
    issuer: "OffSec",
    status: "ACTIVE",
    id: "OS-200-9876",
    tags: ["Web Exploitation", "Code Review"],
    icon: <Code size={24} />,
    color: "#dc2626"
  },
  {
    title: "OSEP",
    fullName: "Offensive Security Experienced Pentester",
    issuer: "OffSec",
    status: "VERIFIED",
    id: "OS-300-5541",
    tags: ["Evasion", "Red Teaming"],
    icon: <Shield size={24} />,
    color: "#dc2626"
  }
];

export default function Certifications() {
  return (
    <div className="certs-page">
      {/* SECTION HEADER */}
      <header className="custom-section-header">
        <div className="header-tag-box">
          <span className="header-tag">[ ACCREDITATION LOG ]</span>
        </div>
        <div className="header-main-title">
          <div className="accent-line left"></div>
          <h2>Certifications</h2>
          <div className="accent-line right"></div>
        </div>
      </header>

      {/* CERTIFICATIONS GRID */}
      <section className="certs-grid">
        {certs.map((cert, i) => (
          <motion.div 
            className="cert-card"
            key={cert.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="cert-card-border"></div>
            <div className="cert-header">
              <div className="cert-icon-box" style={{ "--cert-color": cert.color }}>
                {cert.icon}
              </div>
              <div className="cert-status-badge">
                <span className="pulse-dot"></span>
                {cert.status}
              </div>
            </div>

            <div className="cert-body">
              <div className="cert-id">{cert.id}</div>
              <h3>{cert.title}</h3>
              <p>{cert.fullName}</p>
              
              <div className="cert-tags">
                {cert.tags.map(tag => (
                  <span key={tag} className="cert-tag">{tag}</span>
                ))}
              </div>
            </div>

            <div className="cert-footer">
              <button className="btn-verify">
                VALIDATE CREDENTIALS <Award size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
