import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Send, ArrowRight } from "lucide-react";
import api from "../../services/api";
import "./join-forms.css";

export default function InternshipForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    degree: "",
    duration: "",
    skills: "",
    motivation: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    try {
      await api.post("/api/internship", form);
      alert("APPLICATION SUBMITTED\nWe'll review your internship application and get back to you soon!");
      setForm({
        name: "",
        email: "",
        phone: "",
        education: "",
        degree: "",
        duration: "",
        skills: "",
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
            <span className="form-tag">[ INTERNSHIP APPLICATION ]</span>
          </div>
          <div className="form-title">
            <div className="accent-line left"></div>
            <h1>Internship Program</h1>
            <div className="accent-line right"></div>
          </div>
          <p className="form-description">
            Apply for our hands-on internship program. Get real research exposure, task-driven learning, and mentorship from industry experts.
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

            {/* Education Field */}
            <motion.div
              className="form-group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <label htmlFor="education">College/University</label>
              <input
                id="education"
                type="text"
                placeholder="Name of your educational institution"
                value={form.education}
                onChange={(e) => setForm({ ...form, education: e.target.value })}
                required
              />
            </motion.div>

            {/* Degree Field */}
            <motion.div
              className="form-group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <label htmlFor="degree">Current Degree & Year</label>
              <input
                id="degree"
                type="text"
                placeholder="e.g., B.Tech CSE (3rd Year)"
                value={form.degree}
                onChange={(e) => setForm({ ...form, degree: e.target.value })}
                required
              />
            </motion.div>

            {/* Duration Field */}
            <motion.div
              className="form-group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
            >
              <label htmlFor="duration">Available Internship Duration</label>
              <select
                id="duration"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                required
              >
                <option value="">-- SELECT DURATION --</option>
                <option value="2-months">2 Months</option>
                <option value="3-months">3 Months</option>
                <option value="6-months">6 Months</option>
                <option value="flexible">Flexible</option>
              </select>
            </motion.div>

            {/* Skills Field */}
            <motion.div
              className="form-group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <label htmlFor="skills">Relevant Skills & Technologies</label>
              <textarea
                id="skills"
                placeholder="List your programming languages, tools, and relevant skills..."
                value={form.skills}
                onChange={(e) => setForm({ ...form, skills: e.target.value })}
                required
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
              <label htmlFor="motivation">Why do you want to intern with us?</label>
              <textarea
                id="motivation"
                placeholder="Tell us about your interests in offensive security and what you hope to learn..."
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
