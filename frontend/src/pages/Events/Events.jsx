import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  MapPin,
  Users,
  ArrowRight
} from "lucide-react";
import "./Events.css";

/* ======================
   EVENTS DATA
====================== */

const events = [
  {
    title: "Offensive Security Workshop",
    date: "2025-10-29",
    type: "Workshop",
    description:
      "Hands-on offensive security workshop focused on real-world attack techniques.",
    attendees: "30+",
    location: "OffSecDiary Community",
    details: [
      "Certificates issued",
      "100+ total impact",
      "Practical exposure to offensive security fundamentals"
    ]
  },

  {
    title: "1-Month Offensive Security Training",
    date: "2025-11-01",
    type: "Training",
    description:
      "Intensive 1-month offensive security training with mentorship.",
    attendees: "4+",
    location: "Online",
    details: [
      "Live industry projects",
      "Weekly practical tasks",
      "Mentor-led sessions",
      "5+ hours live training/week"
    ]
  },

  {
    title: "CISEH Certification",
    date: "2026-02-10",
    type: "Workshop",
    description:
      "Hands-on cybersecurity workshop focused on real-world scenarios.",
    attendees: "Open",
    location: "Community Event",
    details: []
  },

  {
    title: "CTF Event",
    date: "2025-11-29",
    type: "CTF",
    description:
      "Competitive CTF focused on exploitation and real-world challenges.",
    attendees: "100+",
    location: "Online",
    details: [
      "Certificates issued",
      "Prizes for top 3",
      "Web exploitation & forensics challenges"
    ]
  },

  {
    title: "Red Vector Masterclass",
    date: "2026-02-10",
    type: "Training",
    description:
      "Advanced offensive security masterclass focused on attack vectors.",
    attendees: "Registration Open",
    location: "Online",
    details: ["1-month advanced training program"]
  }
];

/* ======================
   TYPE COLORS
====================== */

const typeColors = {
  Workshop: "#ff1a1a",
  Conference: "#3b82f6",
  Training: "#f97316",
  CTF: "#22c55e"
};

export default function Events() {
  const [activeTab, setActiveTab] = useState("future");

  /* ======================
     AUTO STATUS LOGIC
  ====================== */

  const today = new Date();

  const categorizedEvents = events.map((event) => {
    const eventDate = new Date(event.date);

    let status = "future";

    if (eventDate.toDateString() === today.toDateString()) {
      status = "present";
    } else if (eventDate < today) {
      status = "past";
    }

    return { ...event, status };
  });

  const filteredEvents = categorizedEvents.filter((e) => {
    if (activeTab === "past") return e.status === "past";
    if (activeTab === "present") return e.status === "present";
    if (activeTab === "future") return e.status === "future";
  });

  return (
    <div className="events-page">

      {/* ================= HEADER ================= */}

      <header className="custom-section-header">

        <div className="header-tag-box">
          <span className="header-tag">[ OPERATION SCHEDULE ]</span>
        </div>

        <div className="header-main-title">
          <div className="accent-line left"></div>
          <h2>Events</h2>
          <div className="accent-line right"></div>
        </div>

        <p className="events-system-subtitle">
          [ FIELD OPERATIONS & MISSION INTEL ]
        </p>

        <div className="events-tabs">
          {["past", "present", "future"].map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>

      </header>

      {/* ================= EVENTS LIST ================= */}

      <section className="events-list">

        <AnimatePresence mode="wait">

          <motion.div
            key={activeTab}
            className="events-container"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.4 }}
          >

            {filteredEvents.map((event, index) => (

              <motion.div
                key={event.title}
                className="event-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >

                <span
                  className="event-type"
                  style={{ color: typeColors[event.type] }}
                >
                  {event.type}
                </span>

                <h3>{event.title}</h3>

                <p className="event-desc">{event.description}</p>

                {/* DETAILS */}

                {event.details.length > 0 && (
                  <ul className="event-details">
                    {event.details.map((d, i) => (
                      <li key={i}>• {d}</li>
                    ))}
                  </ul>
                )}

                {/* META */}

                <div className="event-meta">

                  <span>
                    <Calendar size={14} />{" "}
                    {new Date(event.date).toDateString()}
                  </span>

                  <span>
                    <Users size={14} /> {event.attendees}
                  </span>

                  <span>
                    <MapPin size={14} /> {event.location}
                  </span>

                </div>

                {/* ACTION */}

                {event.status !== "past" && (

                  <button className="event-btn">

                    {event.status === "present"
                      ? "JOIN NOW"
                      : "REGISTER"}

                    <ArrowRight size={14} />

                  </button>

                )}

              </motion.div>

            ))}

          </motion.div>

        </AnimatePresence>

      </section>

    </div>
  );
}
