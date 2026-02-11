import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./JoinUs.css";

export default function JoinUs() {
  const navigate = useNavigate();
  return (
    <div className="join-page">

      {/* HEADER */}

      <section className="unified-section">

        <div className="section-header">
          <span className="section-tag">[ JOIN THE NETWORK ]</span>

          <h2 className="section-title">
            <span className="title-line"></span>
            JOIN OFFSECDIARY
            <span className="title-line"></span>
          </h2>

          <p className="join-intro">
            Become part of a growing offensive security ecosystem focused on
            real-world skills, research, and impact.
          </p>
        </div>

        {/* PROGRAM BLOCKS */}

        <div className="join-grid">

          {/* TRAINING */}

          <JoinCard
            title="Training Programs"
            points={[
              "1 Month – Fundamentals",
              "3 Months – Practical exploitation",
              "6 Months – Advanced research"
            ]}
            onClick={() => navigate("/training-form")}
            button="Apply for Training"
          />

          {/* INTERNSHIP */}

          <JoinCard
            title="Internship Program"
            points={[
              "Hands-on research exposure",
              "Task-driven learning",
              "Mentorship ecosystem"
            ]}
            onClick={() => navigate("/internship-form")}
            button="Apply for Internship"
          />

          {/* SHADOW CORPS */}

          <JoinCard
            title="Shadow Corps"
            points={[
              "Campus ambassador role",
              "Leadership & outreach",
              "Security advocacy"
            ]}
            onClick={() => navigate("/shadow-corps-form")}
            button="Join Shadow Corps"
          />

        </div>

        {/* ELIGIBILITY */}

        <div className="eligibility-grid">

          <EligibilityCard
            title="Eligible Participants"
            list={[
              "Students seeking practical exposure",
              "Beginners entering cybersecurity",
              "Working professionals upskilling",
              "Security enthusiasts"
            ]}
          />

          <EligibilityCard
            title="Eligibility Criteria"
            list={[
              "Basic networking knowledge recommended",
              "Strong ethical mindset",
              "Willingness for hands-on labs"
            ]}
          />

        </div>

      </section>

    </div>
  );
}

/* ================= CARD COMPONENTS ================= */

function JoinCard({ title, points, onClick, button }) {
  return (
    <motion.div
      className="join-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
    >
      <h3>{title}</h3>

      <ul>
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>

      <button onClick={onClick} className="join-btn">
        {button}
      </button>
    </motion.div>
  );
}

function EligibilityCard({ title, list }) {
  return (
    <motion.div
      className="eligibility-card"
      whileHover={{ scale: 1.02 }}
    >
      <h3>{title}</h3>

      <ul>
        {list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </motion.div>
  );
}
