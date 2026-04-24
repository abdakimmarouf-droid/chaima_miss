import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { AIAssistant } from './components/ui/AIAssistant';
import Home from './pages/Home';
import Countries from './pages/Countries';
import Activities from './pages/Activities';
import StudentsCorner from './pages/StudentsCorner';
import Gallery from './pages/Gallery';
import Program from './pages/Program';
import Awards from './pages/Awards';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/countries" element={<Countries />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/students" element={<StudentsCorner />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/program" element={<Program />} />
            <Route path="/awards" element={<Awards />} />
          </Routes>
        </main>
        <AIAssistant />
        <Footer />
      </div>
    </Router>
  );
}
