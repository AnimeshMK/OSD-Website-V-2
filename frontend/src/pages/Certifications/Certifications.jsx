import { useState } from "react";
import "./certifications.css";

const categories = [
  { id: "ctf-part", label: "CTF Participation", json: "/data/ctf_participation.json" },
  { id: "ctf-win", label: "CTF Winners", json: "/data/ctf_winners.json" },
  { id: "intern-cert", label: "Certifications", json: "/data/internship_certificates.json" },
  { id: "guest-cert", label: "Guest Speakers", json: "/data/internship_guest_speakers.json" },
  { id: "sr-cert", label: "Special Recognition", json: "/data/internship_special_recognition.json" },
  { id: "ctf-badge", label: "CTF Badges", json: "/data/ctf_winner_badges.json" },
  { id: "shadow-badge", label: "Shadow Corps", json: "/data/shadow_corps_badges.json" },
  { id: "cadet-badge", label: "Cadet Badges", json: "/data/cadet_badges.json" }
];

export default function Certifications() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!activeCategory) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch(activeCategory.json);
      const data = await res.json();
      const info = data[input.trim().toUpperCase()];

      if (!info) {
        setResult({ valid: false });
      } else {
        setResult({ valid: true, data: info });
      }
    } catch {
      setResult({ error: true });
    }

    setLoading(false);
  };

  return (
    <div className="cert-page">

      {/* HEADER */}
      <div className="custom-section-header">
        <div className="header-tag-box">
          <span className="header-tag">[ VERIFICATION PORTAL ]</span>
        </div>
        <div className="header-main-title">
          <div className="accent-line left"></div>
          <h2>UNIVERSAL CERTIFICATE VERIFICATION</h2>
          <div className="accent-line right"></div>
        </div>
      </div>

      {/* CATEGORY BUTTONS */}
      <div className="cert-category-grid">
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`cert-btn ${activeCategory?.id === cat.id ? "active" : ""}`}
            onClick={() => {
              setActiveCategory(cat);
              setResult(null);
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* VERIFICATION PANEL */}
      {activeCategory && (
        <div className="verify-wrapper">
          <h3>{activeCategory.label}</h3>

          <form onSubmit={handleVerify} className="verify-form">
            <input
              type="text"
              placeholder="Enter Certificate ID"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              required
            />
            <button type="submit">Verify</button>
          </form>

          <div className="results">
            {loading && <div className="loading">Checking...</div>}

            {result?.valid === false && (
              <div className="invalid">
                ❌ Certificate Not Found
              </div>
            )}

            {result?.error && (
              <div className="invalid">
                Error loading registry.
              </div>
            )}

            {result?.valid && (
              <div className="valid">
                ✅ Certificate Verified
                <div className="details">
                  {Object.entries(result.data).map(([k, v]) =>
                    k !== "badge_image" ? (
                      <p key={k}>
                        <strong>{k.toUpperCase()}:</strong> {v}
                      </p>
                    ) : null
                  )}

                  {result.data.badge_image && (
                    <img
                      src={result.data.badge_image}
                      alt="Badge"
                      className="badge-img"
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}