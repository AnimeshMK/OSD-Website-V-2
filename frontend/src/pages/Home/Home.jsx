import React, { useState, useEffect, useRef } from 'react';
import './home.css';
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";


const Home = () => {

  const [typedText, setTypedText] = useState('');
  const [showOutput, setShowOutput] = useState(false);
  const canvasRef = useRef(null);
  const fullCommand = 'whoami --capabilities';

  // Matrix rain effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#dc2626';
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);
    return () => clearInterval(interval);
  }, []);

  // Typing effect
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullCommand.length) {
        setTypedText(fullCommand.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
        setTimeout(() => setShowOutput(true), 500);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  // Counter animation
  useEffect(() => {
    const animateCounter = (id, target) => {
      const element = document.getElementById(id);
      if (!element) return;

      let current = 0;
      const increment = target / 100;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          element.textContent = target;
          clearInterval(timer);
        } else {
          element.textContent = Math.floor(current);
        }
      }, 20);
    };

    setTimeout(() => {
      animateCounter('exploits', 1337);
      animateCounter('systems', 247);
      animateCounter('success', 99.9);
    }, 1000);
  }, []);

  return (
    <div className="home-content">
      {/* Hero Section - Only section with matrix rain */}
      <section className="hero">
        <canvas ref={canvasRef} className="matrix-bg"></canvas>
        <div className="scanline"></div>
        <div className="glitch-overlay"></div>
        <div className="hero-container">
          <div className="hero-terminal">
            <div className="terminal-header">
              <span className="terminal-dot red"></span>
              <span className="terminal-dot yellow"></span>
              <span className="terminal-dot green"></span>
              <span className="terminal-title">root@offsecdiary:~#</span>
            </div>
            <div className="terminal-body">
              <div className="terminal-line">
                <span className="prompt">root@offsecdiary</span>
                <span className="path">~</span>
                <span className="cursor">$</span>
                <span className="command">{typedText}</span>
                <span className="cursor-blink">|</span>
              </div>
              {showOutput && (
                <div className="terminal-output">
                  <div className="output-line">[+] Penetration Testing</div>
                  <div className="output-line">[+] Red Team Operations</div>
                  <div className="output-line">[+] Exploit Development</div>
                  <div className="output-line">[+] Malware Analysis</div>
                  <div className="output-line success">[SUCCESS] All systems operational</div>
                </div>
              )}
            </div>
          </div>

          <div className="hero-content">
            <div className="glitch-wrapper">
              <h1 className="hero-title" data-text="WE BREACH SYSTEMS">WE BREACH SYSTEMS</h1>
            </div>
            <p className="hero-subtitle">
              <span className="code-bracket">&lt;</span>
              Offensive Security | Pen-Testing | Red Team Operations
              <span className="code-bracket">/&gt;</span>
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number" id="exploits">0</span>
                <span className="stat-label">EXPLOITS DISCOVERED</span>
              </div>
              <div className="stat-item">
                <span className="stat-number" id="systems">0</span>
                <span className="stat-label">SYSTEMS SECURED</span>
              </div>
              <div className="stat-item">
                <span className="stat-number" id="success">0</span>
                <span className="stat-label">% SUCCESS RATE</span>
              </div>
            </div>
            <div className="hero-cta">
              <a href="/events" className="btn btn-primary">
                <span className="btn-text">INITIATE BREACH</span>
              </a>
              <a href="/about" className="btn btn-secondary">
                <span className="btn-icon">&gt;&gt;</span> ACCESS INTEL
              </a>
            </div>
          </div>
        </div>

        <div className="floating-code">
          <div className="code-snippet" style={{top: '20%', left: '10%'}}>
            <code>import socket</code>
          </div>
          <div className="code-snippet" style={{top: '60%', right: '15%'}}>
            <code>exploit.execute()</code>
          </div>
          <div className="code-snippet" style={{bottom: '30%', left: '20%'}}>
            <code>nc -lvp 4444</code>
          </div>
          <div className="code-snippet" style={{top: '40%', right: '10%'}}>
            <code>chmod +x payload</code>
          </div>
        </div>
      </section>

      {/* WHY OFFSECDIARY */}
      <section className="why-section">

  <div className="why-header">
    <div className="ops-label">[ WHY CHOOSE US ]</div>

    <h2 className="section-title">
              <span className="title-line"></span>
              WHY OFFSECDIARY?
              <span className="title-line"></span>
            </h2>

    <p className="why-quote">
      "We Don't Teach Tools. We Build Operators."
    </p>
  </div>

  <div className="why-grid">

    <div className="why-card">
      <h3>Real-World Focus</h3>
      <p>
        Training based on how real attackers operate — not theoretical
        checklists or tool-driven workflows.
      </p>
    </div>

    <div className="why-card">
      <h3>Hands-On Execution</h3>
      <p>
        Labs, adversary simulations, CTFs, and live environments drive
        every learning experience.
      </p>
    </div>

    <div className="why-card">
      <h3>Building Operators</h3>
      <p>
        We develop professionals capable of thinking, exploiting, and
        defending — not just running scanners.
      </p>
    </div>

  </div>

  <div className="why-terminal">
    OffSecDiary bridges the gap between theory and real-world offensive
    security through research-driven, hands-on learning.
  </div>

</section>


      {/* Capabilities Section */}
      <section className="threat-intel">
        <div className="section-container">
          <div className="section-header">
            <span className="section-tag">[ THREAT INTELLIGENCE ]</span>
            <h2 className="section-title">
              <span className="title-line"></span>
              OUR OFFENSIVE CAPABILITIES
              <span className="title-line"></span>
            </h2>
          </div>

          <div className="capabilities-grid">
            {[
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
      '1 Month – Fundamentals',
      '3 Months – Practical Exploitation',
      '6 Months – Advanced Research'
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
               
            .map((capability, index) => (
              <div className="capability-card" key={index}>
                <div className="card-header">
                  <div className="card-icon">
                    <div className="icon-hex"></div>
                  </div>
                  <h3 className="card-title">{capability.title}</h3>
                </div>
                <p className="card-description">{capability.description}</p>
                <div className="card-footer">
                  {capability.techs.map((tech, i) => (
                    <span className="card-tech" key={i}>{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* JOIN US BLOCK */}
<section className="join-section">

  <div className="section-container">

    <div className="section-header">
      <span className="section-tag">[ JOIN THE NETWORK ]</span>

      <h2 className="section-title">
        <span className="title-line"></span>
        WHO CAN JOIN
        <span className="title-line"></span>
      </h2>

      <p className="join-intro">
        OffSecDiary programs are open to individuals genuinely interested in
        offensive security and hands-on cybersecurity learning.
      </p>
    </div>

    <div className="join-grid">

      <div className="join-card">
        <h3>Eligible Participants</h3>
        <ul>
          <li>Students seeking practical exposure to offensive security</li>
          <li>Beginners starting a cybersecurity career</li>
          <li>Working professionals upskilling in offensive security</li>
          <li>Security enthusiasts passionate about research & ethical hacking</li>
        </ul>
      </div>

      <div className="join-card">
        <h3>Eligibility Criteria</h3>
        <ul>
          <li>Basic computer & networking knowledge recommended</li>
          <li>Strong interest in ethical cybersecurity learning</li>
          <li>Willingness for hands-on labs & real-world scenarios</li>
        </ul>
      </div>

    </div>

  </div>

</section>
      
      {/* OUR TEAM SECTION */}
      <OurTeamSection />
      
{/* ================= ACHIEVEMENTS & IMPACT ================= */}
<section className="unified-section">

  <div className="section-header">
    <span className="section-tag">[ IMPACT METRICS ]</span>

    <h2 className="section-title">
      <span className="title-line"></span>
      ACHIEVEMENTS & IMPACT
      <span className="title-line"></span>
    </h2>
  </div>

  <div className="impact-grid">

    {[
      ["3+", "Workshops & Events Conducted"],
      ["15+", "Learners & Participants Trained"],
      ["1+", "Training Programs Delivered"],
      ["300+", "Community Growth"],
      ["3+", "Research Contributions"],
      ["30+", "Internship Impact"],
      ["200+", "Certifications Issued"],
      ["500+", "Total Individuals Impacted"]
    ].map(([value, label], i) => (

      <motion.div
        key={i}
        className="impact-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.08 }}
      >
        <h3>{value}</h3>
        <p>{label}</p>
      </motion.div>

    ))}

  </div>

</section>


      {/* CTA Section */}
            

      <section className="cta">
        <div className="cta-container">
          <div className="cta-terminal">
            <div className="terminal-header">
              <span className="terminal-dot red"></span>
              <span className="terminal-dot yellow"></span>
              <span className="terminal-dot green"></span>
            </div>
            <div className="cta-content">
              <h2 className="cta-title">
                <span className="cta-prompt">root@offsecdiary:~#</span> 
                <span className="cta-command">./initiate_engagement.sh</span>
              </h2>
              <p className="cta-description">
                Ready to test your defenses? Let's simulate a real attack and identify your vulnerabilities before threat actors do.
              </p>
              <div className="cta-buttons">
                <a href="/enquiry" className="btn btn-primary">
                  <span className="btn-text">START ENGAGEMENT</span>
                </a>
                <a href="/events" className="btn btn-secondary">
                  <span className="btn-icon">&gt;&gt;</span> VIEW OPERATIONS
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};



export default Home;

const team = [
  { name: "Mr_Spice", role: "SOFTWARE DEVELOPMENT", skills: ["Full-stack development", "Testing"] },
  { name: "Heartking", role: "OPERATION", skills: ["Detection engineering", "Purple teaming"] },
  { name: "fallacy", role: "GHOST LAB", skills: ["Java", "C", "Python", "SolidWorks"] },
  { name: "0byte", role: "RESEARCH & DEVELOPMENT", skills: ["Vulnerability assessment", "Penetration testing"] },
  { name: "RootX", role: "UI / UX DESIGN", skills: ["Python", "UI design", "Cybersecurity"] },
  { name: "sudoX", role: "UI/UX & DESIGN", skills: ["Python", "UI/UX design"] },
  { name: "Tanya", role: "UI/UX & DESIGN", skills: ["Python", "UI/UX"] },
  { name: "rishi.tech", role: "R & D", skills: ["Research", "Technical analysis"] },
  { name: "SystemsQueen", role: "SOFTWARE DEVELOPER", skills: ["Backend development", "API design", "System architecture"] },
  { name: "Research Army", role: "R&D", skills: ["NLP (learning)"] },
  { name: "Ciphera", role: "SOFTWARE DEVELOPMENT", skills: ["Frontend development", "Secure UI structuring"] },
  { name: "Sushil Sharma", role: "R & D", skills: ["Research"] }
];

/* ===================== TEAM CARD ===================== */

function TeamCard({ member, rotation }) {
  const [flip, setFlip] = useState(false);

  return (
    <div
      className="team-card-wrapper"
      style={{
        transform: `translate(-50%, -50%) rotateY(${rotation}deg) translateZ(500px)`
      }}
      onClick={() => setFlip(!flip)}
    >
      <motion.div
        className="team-card"
        animate={{ rotateY: flip ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
      >
        {/* FRONT */}
        <div className="team-front">
          <div className="red-strip" />
          <h3>{member.name}</h3>
          <p>{member.role}</p>
          <span>CLICK TO VIEW</span>
        </div>

        {/* BACK */}
        <div className="team-back">
          <div className="red-strip" />
          <h3>{member.name}</h3>
          <ul>
            {member.skills.map((s) => (
              <li key={s}>
                <span></span>{s}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

/* ===================== TEAM SECTION ===================== */

export function OurTeamSection() {
  const [rotation, setRotation] = useState(0);

  const handleDrag = (_, info) => {
    setRotation((prev) => prev + info.delta.x * 0.4);
  };

  return (
    <section className="team-section">
      <div className="team-header">
  <span className="section-tag">[ PERSONNEL MODULE ]</span>
  <h2 className="section-title">
    <span className="title-line"></span>
    OUR TEAM
    <span className="title-line"></span>
  </h2>
  <p>
    The operators behind OffSecDiary – researchers, developers, and designers forming the offensive security core.
  </p>
</div>

      <div className="team-carousel-container">
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          onDrag={handleDrag}
          className="team-carousel"
        >
          {team.map((member, index) => (
            <TeamCard
              key={member.name}
              member={member}
              rotation={(index * 360) / team.length + rotation}
            />
          ))}
        </motion.div>

        <div className="team-drag-hint">
          <ChevronLeft />
          <span>DRAG TO ROTATE TEAM</span>
          <ChevronRight />
        </div>
      </div>
    </section>
  );
}

