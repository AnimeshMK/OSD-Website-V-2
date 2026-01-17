import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import AppRoutes from "./Routes";
import "../styles/layout.css";

export default function Layout() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-content">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}
