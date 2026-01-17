import { useRoutes } from "react-router-dom";

import Home from "../pages/Home/Home";
import Events from "../pages/Events/Events";
import Enquiry from "../pages/Enquiry/Enquiry";
import Gallery from "../pages/Gallery/Gallery";
import Blogs from "../pages/Blogs/Blogs";
import Certifications from "../pages/Certifications/Certifications";
import Services from "../pages/Services/Services";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return useRoutes([
    { path: "/", element: <Home /> },
    { path: "/events", element: <Events /> },
    { path: "/enquiry", element: <Enquiry /> },
    { path: "/gallery", element: <Gallery /> },
    { path: "/blogs", element: <Blogs /> },
    { path: "/certifications", element: <Certifications /> },
    { path: "/services", element: <Services /> },
    { path: "*", element: <NotFound /> }
  ]);
}
