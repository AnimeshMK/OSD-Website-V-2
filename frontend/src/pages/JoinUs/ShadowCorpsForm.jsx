import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Send, ArrowRight } from "lucide-react";
import api from "../../services/api";
import "./join-forms.css";

export default function ShadowCorpsForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    role: "",
    followers: "",
    experience: "",
    motivation: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    try {
      await api.post("/api/shadow-corps", form);
      alert("APPLICATION SUBMITTED\nWe'll review your Shadow Corps application and get back to you soon!");
      setForm({
        name: "",
        email: "",
        phone: "",
        college: "",
        role: "",
        followers: "",
        experience: "",
        motivation: ""
      });
    } catch (err) {
      const msg = err.response?.data?.error || "Something went wrong. Please try again.";
      alert("SUBMISSION FAILED\n" + msg);
    } finally {
      setIsSubmitted(false);
    }
  };

  return (
    <motion.div className="form-page">
      <button className="back-button" onClick={() => navigate("/joinus")}>
        <ArrowLeft size={20} /> Back to Join Us
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="form-container"
      >
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="form-header"
        >
          <div className="form-tag-box">
            <span className="form-tag">[ SHADOW CORPS APPLICATION ]</span>
          </div>
          <div className="form-title">
            <div className="accent-line left"></div>
            <h1>Shadow Corps Program</h1>
            <div className="accent-line right"></div>
          </div>
          <p className="form-description">
            Join our campus ambassador program. Lead security initiatives, build community, and drive cybersecurity awareness on your campus.
          </p>
        </motion.div>

        {/* Form Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="form-section"
        >
          <form onSubmit={handleSubmit} className="application-form">
            {/* Name Field */}
            <motion.div
              className="form-group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </motion.div>

            {/* Email Field */}
            <motion.div
              className="form-group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
            >
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="your.email@domain.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </motion.div>

            {/* Phone Field */}
            <motion.div
              className="form-group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                type="tel"
                placeholder="Your contact number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
            </motion.div>

            {/* College Field */}
            <motion.div
              className="form-group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <label htmlFor="college">College/University</label>
              <input
                id="college"
                type="text"
                placeholder="Name of your college/university"
                value={form.college}
                onChange={(e) => setForm({ ...form, college: e.target.value })}
                required
              />
            </motion.div>

            {/* Current Role Field */}
            <motion.div
              className="form-group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <label htmlFor="role">Current Role/Position</label>
              <input
                id="role"
                type="text"
                placeholder="e.g., Student, Club Lead, Community Organizer"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                required
              />
            </motion.div>

            {/* Social Reach Field */}
            <motion.div
              className="form-group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
            >
              <label htmlFor="followers">Social Media Reach (Followers/Network)</label>
              <input
                id="followers"
                type="text"
                placeholder="Approximate reach across platforms"
                value={form.followers}
                onChange={(e) => setForm({ ...form, followers: e.target.value })}
              />
            </motion.div>

            {/* Experience Field */}
            <motion.div
              className="form-group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <label htmlFor="experience">Leadership & Community Experience</label>
              <textarea
                id="experience"
                placeholder="Describe your experience in leading initiatives, organizing events, or building communities..."
                value={form.experience}
                onChange={(e) => setForm({ ...form, experience: e.target.value })}
                rows="4"
              />
            </motion.div>

            {/* Motivation Field */}
            <motion.div
              className="form-group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
            >
              <label htmlFor="motivation">Why do you want to join Shadow Corps?</label>
              <textarea
                id="motivation"
                placeholder="Tell us about your passion for cybersecurity, community building, and what you hope to achieve as an ambassador..."
                value={form.motivation}
                onChange={(e) => setForm({ ...form, motivation: e.target.value })}
                required
                rows="6"
              />
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              className="submit-button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitted}
            >
              <Send size={18} />
              SUBMIT APPLICATION
              <ArrowRight size={18} />
            </motion.button>
          </form>

          {/* Security Notice */}
          <motion.div
            className="security-notice"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="notice-badge">🔒</span>
            <p>Your application is secure and will be reviewed by our team within 3-5 business days.</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
