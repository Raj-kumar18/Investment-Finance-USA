import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import VideoPage from "./pages/VideoPage";
import { Toaster } from "react-hot-toast";
import Assets from "./pages/Assets";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

function App() {
  return (
    <div className="min-h-screen ">
      {/* Toast notifications */}
      <Toaster position="top-center" reverseOrder={false} />

      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/assets" element={<Assets />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/video/:slug" element={<VideoPage />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
