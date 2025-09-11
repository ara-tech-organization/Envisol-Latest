import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";

import EnquireForm from "./pages/EnquireForm";
import About from "./pages/About";
import Products from "./pages/Products";
import Sustainability from "./pages/Sustainability";
import Contact from "./pages/Contact";
import Certificate from "./pages/Certificate";
import ScrollToTopButton from "./components/ScrollToTopButton";
import WhatsAppButton from "./components/WhatsAppButton";

const App = () => {
  return (
    <Router>
      <div className="w-full overflow-hidden">
        <Navbar />
        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/enquire" element={<EnquireForm />} />
          <Route path="/certificate" element={<Certificate />} />

          {/* Catch-all route for unwanted paths */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
        {/* Scroll To Top Button */}
        <ScrollToTopButton />
        {/* WhatsApp Button */}
        <WhatsAppButton />
      </div>
    </Router>
  );
};

export default App;
