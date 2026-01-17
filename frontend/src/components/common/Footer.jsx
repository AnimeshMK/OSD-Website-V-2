import "../../styles/footer.css";
import logo from "../../assets/images/bootlogo_noname.PNG";

export default function Footer() {
  return (
    <footer className="command-footer">

      {/* SCANLINE */}
      <div className="footer-scanline"></div>

      <div className="footer-inner">

        {/* BRAND */}
        <div className="footer-brand">
          <img src={logo} alt="OffSecDiary Logo" className="footer-logo" />
          <span className="footer-name">OFFSECDIARY</span>
        </div>

        {/* LINKS */}
        <div className="footer-links">

          <div className="footer-col">
            <span className="footer-title">NAVIGATION</span>
            <a href="/">Home</a>
            <a href="/events">Events</a>
            <a href="/gallery">Gallery</a>
            <a href="/blogs">Blogs</a>
          </div>

          <div className="footer-col">
            <span className="footer-title">RESOURCES</span>
            <a href="/certifications">Certifications</a>
            <a href="/services">Services</a>
            <a href="/enquiry">Enquiry</a>
          </div>

          <div className="footer-col">
            <span className="footer-title">SYSTEM</span>
            <span className="footer-meta">Status: ONLINE</span>
            <span className="footer-meta">Node: OFFSEC-CORE</span>
            <span className="footer-meta">Build: V2</span>
          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <span>© 2026 OFFSECDIARY — Offensive Security & Research</span>
        <span className="footer-tagline">
          Built with curiosity, discipline, and controlled chaos.
        </span>
      </div>

    </footer>
  );
}
