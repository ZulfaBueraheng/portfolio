import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AutoService from "./projects/AutoService";
import BackToTop from "./components/BackToTop";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <>
            <Navbar />
            <main>
              <Home />
              <About />
              <Experience />
              <Projects />
              <Contact />
              <Footer />
            </main>
          </>
        } />
        
        <Route path="/projects/auto-service" element={<AutoService />} />

      </Routes>
      <BackToTop />
    </Router>
  );
}

export default App;
