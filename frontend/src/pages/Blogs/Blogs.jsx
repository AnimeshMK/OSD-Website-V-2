import React from "react";
import { motion } from "framer-motion";
import { Clock, User, ChevronRight, Terminal, BookOpen } from "lucide-react";
import "./blogs.css";

const blogPosts = [
  {
    id: "LOG-001",
    title: "Bypassing Modern EDR via Direct Syscalls",
    excerpt: "Exploring the implementation of direct system calls in Go to evade user-mode hooks and monitoring.",
    author: "Root_Admin",
    date: "2024-05-12",
    readTime: "15 min",
    category: "REVERSE ENGINEERING",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800"
  },
  {
    id: "LOG-002",
    title: "OAuth2.0 Flow Exploitation in Cloud Environments",
    excerpt: "A technical breakdown of misconfigured redirect URIs and state parameter bypasses in modern SaaS.",
    author: "Null_Ptr",
    date: "2024-05-08",
    readTime: "12 min",
    category: "WEB SEC",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?w=800"
  },
  {
    id: "LOG-003",
    title: "Kernel-Mode Rootkit Development: A Deep Dive",
    excerpt: "Understanding the Windows I/O Manager and driver communication for stealthy persistence.",
    author: "Kernel_Dev",
    date: "2024-05-01",
    readTime: "25 min",
    category: "EXPLOIT DEV",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
  }
];

export default function Blogs() {
  return (
    <div className="blogs-page">
      {/* SECTION HEADER (Based on OffSec Theme) */}
      <header className="custom-section-header">
        <div className="header-tag-box">
          <span className="header-tag">[ OPERATIONAL INTEL ]</span>
        </div>
        <div className="header-main-title">
          <div className="accent-line left"></div>
          <h2>Technical Blogs</h2>
          <div className="accent-line right"></div>
        </div>
      </header>

      {/* BLOG GRID */}
      <section className="blogs-grid">
        {blogPosts.map((post, i) => (
          <motion.article 
            className="blog-card"
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="blog-image-wrapper">
              <img src={post.image} alt={post.title} />
              <div className="blog-category-tag">{post.category}</div>
            </div>

            <div className="blog-content">
              <div className="blog-meta-top">
                <span className="blog-id">{post.id}</span>
                <span className="blog-date">{post.date}</span>
              </div>
              
              <h3 className="blog-title">{post.title}</h3>
              <p className="blog-excerpt">{post.excerpt}</p>

              <div className="blog-footer">
                <div className="author-info">
                  <User size={14} className="icon-red" />
                  <span>{post.author}</span>
                </div>
                <div className="read-info">
                  <Clock size={14} />
                  <span>{post.readTime}</span>
                </div>
              </div>

              <button className="btn-read-more">
                DECRYPT ENTRY <ChevronRight size={16} />
              </button>
            </div>
          </motion.article>
        ))}
      </section>
    </div>
  );
}