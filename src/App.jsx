import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Events from "./pages/Events";
import GalleryPage from "./pages/GalleryPage";
import Agenda from "./pages/Agenda";
import Abstracts from "./pages/Abstracts";
import EventDetails from "./pages/EventDetails";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:eventId" element={<EventDetails />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/abstracts" element={<Abstracts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}
