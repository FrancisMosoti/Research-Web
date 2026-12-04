import { Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Events from "./pages/Events";
import GalleryPage from "./pages/GalleryPage";
import Agenda from "./pages/Agenda";
import Abstracts from "./pages/Abstracts";
import EventDetails from "./pages/EventDetails";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import AcceptInvitation from "./pages/AcceptInvitation";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";

export default function App() {
  const { pathname } = useLocation();
  const isStandalonePage =
    pathname === "/login" ||
    pathname === "/forgot-password" ||
    pathname.startsWith("/invite/accept/") ||
    pathname.startsWith("/admin/");

  return (
    <div className="flex min-h-screen flex-col">
      {!isStandalonePage && <Header />}

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:eventId" element={<EventDetails />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/abstracts" element={<Abstracts />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route
            path="/invite/accept/:token"
            element={<AcceptInvitation />}
          />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminDashboard />} />
          <Route path="/admin/abstracts" element={<AdminDashboard />} />
          <Route path="/admin/invitations" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      {!isStandalonePage && <Footer />}
    </div>
  );
}
