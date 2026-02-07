import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Gallery.css";

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const galleryItems = [
    { id: 1, title: "Web Security Workshop", type: "EVENTS", date: "12 FEB 2026", img: "/images/event1.jpg" },
    { id: 2, title: "CTF Battle Night", type: "CTFs", date: "25 FEB 2026", img: "/images/ctf1.jpg" },
    { id: 3, title: "Team Meetup", type: "TEAM", date: "05 MAR 2026", img: "/images/team1.jpg" },
    { id: 4, title: "Advanced Workshop Session", type: "WORKSHOPS", date: "18 MAR 2026", img: "/images/workshop1.jpg" },
  ];

  const filters = ["ALL", "EVENTS", "WORKSHOPS", "CTFs", "TEAM"];

  const filteredItems =
    activeFilter === "ALL"
      ? galleryItems
      : galleryItems.filter((item) => item.type === activeFilter);

  // ESC + Arrow navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (selectedIndex === null) return;

      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === 0 ? filteredItems.length - 1 : prev - 1
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, filteredItems.length]);

  return (
    <div className="gallery-page">
      {/* HERO */}
      {/* ================= GALLERY HEADER ================= */}
<header className="custom-section-header">
  <div className="header-tag-box">
    <span className="header-tag">[ MEDIA ARCHIVE ]</span>
  </div>
  <div className="header-main-title">
    <div className="accent-line left"></div>
    <h2>Gallery</h2>
    <div className="accent-line right"></div>
  </div>
  <p className="gallery-subtitle">Visual Archives of Operations & Missions</p>
</header>

      {/* FILTERS */}
      <div className="gallery-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={activeFilter === filter ? "active-filter" : ""}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* GRID */}
      <motion.div
  className="gallery-grid"
  layout
>
  <AnimatePresence>
    {filteredItems.map((item, index) => (
      <motion.div
        className="gallery-card"
        key={item.id}
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3 }}
        onClick={() => setSelectedIndex(index)}
      >
        <img
  src={item.img}
  alt={item.title}
  loading="lazy"
  onLoad={(e) => e.target.classList.add("loaded")}
/>
        <div className="gallery-info">
          <h3>{item.title}</h3>
          <p>{item.type} • {item.date}</p>
        </div>
      </motion.div>
    ))}
  </AnimatePresence>
</motion.div>


      {/* MODAL VIEW */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="gallery-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              className="gallery-modal-content"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <span className="gallery-close" onClick={() => setSelectedIndex(null)}>✕</span>

              <div className="scanline-overlay"></div>

              <img
                src={filteredItems[selectedIndex].img}
                alt={filteredItems[selectedIndex].title}
              />

              <motion.div
  className="gallery-card upload-placeholder"
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.4 }}
>
  <div className="upload-content">
    <h2>+</h2>
    <p>UPLOAD MODULE</p>
    <p>Admin Access Required</p>
    <p>Coming Soon</p>
  </div>
</motion.div>


              <div className="gallery-modal-info">
                <h2>{filteredItems[selectedIndex].title}</h2>
                <p>
                  {filteredItems[selectedIndex].type} • {filteredItems[selectedIndex].date}
                </p>
                <p className="gallery-hint">
                  [ ESC to close | ← → to navigate ]
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
