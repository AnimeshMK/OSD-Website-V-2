import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";

import Home from "../pages/Home/Home";
import Events from "../pages/Events/Events";
import Gallery from "../pages/Gallery/Gallery";
import Blogs from "../pages/Blogs/Blogs";
import Certifications from "../pages/Certifications/Certifications";
import Services from "../pages/Services/Services";
import Enquiry from "../pages/Enquiry/Enquiry";
import JoinUs from "../pages/JoinUs/JoinUs";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="events" element={<Events />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="certifications" element={<Certifications />} />
        <Route path="services" element={<Services />} />
        <Route path="enquiry" element={<Enquiry />} />
        <Route path="JoinUs" element={<JoinUs />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
