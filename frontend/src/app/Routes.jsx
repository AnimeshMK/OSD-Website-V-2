import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";

import Home from "../pages/Home/Home";
import Events from "../pages/Events/Events";
import Gallery from "../pages/Gallery/Gallery";
import Blogs from "../pages/Blogs/Blogs";
import Certifications from "../pages/Certifications/Certifications";
import Services from "../pages/Services/Services";
import ServiceDetail from "../pages/Services/ServiceDetail";
import KnowMore from "../pages/Services/KnowMore";
import EnquiryTerminal from "../pages/Services/EnquiryTerminal";
import Enquiry from "../pages/Enquiry/Enquiry";
import JoinUs from "../pages/JoinUs/JoinUs";
import TrainingForm from "../pages/JoinUs/TrainingForm";
import InternshipForm from "../pages/JoinUs/InternshipForm";
import ShadowCorpsForm from "../pages/JoinUs/ShadowCorpsForm";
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
        <Route path="know-more/:id" element={<KnowMore />} />
        <Route path="enquiry-terminal/:id" element={<EnquiryTerminal />} />
        <Route path="services/:id" element={<ServiceDetail />} />
        <Route path="enquiry" element={<Enquiry />} />
        <Route path="joinus" element={<JoinUs />} />
        <Route path="training-form" element={<TrainingForm />} />
        <Route path="internship-form" element={<InternshipForm />} />
        <Route path="shadow-corps-form" element={<ShadowCorpsForm />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
