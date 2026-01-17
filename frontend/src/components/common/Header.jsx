import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <h2>OffSecDiary</h2>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/blogs">Blogs</Link>
        <Link to="/certifications">Certifications</Link>
        <Link to="/services">Services</Link>
        <Link to="/enquiry">Enquiry</Link>
      </nav>
    </header>
  );
}
