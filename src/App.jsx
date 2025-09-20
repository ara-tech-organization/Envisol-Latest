import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTopButton from "./components/ScrollToTopButton";
import WhatsAppButton from "./components/WhatsAppButton";

import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Sustainability from "./pages/Sustainability";
import Contact from "./pages/Contact";
import EnquireForm from "./pages/EnquireForm";
import Certificate from "./pages/Certificate";
import Segment from "./pages/Segment";

const App = () => {
  return (
    <Router>
      <div className="w-full overflow-hidden">
        {/* Navbar */}
        <Navbar />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/certificate" element={<Certificate />} />
          <Route path="/segment" element={<Segment />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/enquire" element={<EnquireForm />} />

          {/* Catch-all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Footer */}
        <Footer />

        {/* Floating Buttons */}
        <ScrollToTopButton />
        <WhatsAppButton />
      </div>
    </Router>
  );
};

export default App;
