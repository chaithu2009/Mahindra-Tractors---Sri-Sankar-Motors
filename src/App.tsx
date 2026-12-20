import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { HomePage } from './pages/Home/HomePage';
import { TractorsPage } from './pages/Tractors/TractorsPage';
import { TractorDetailsPage } from './pages/TractorDetails/TractorDetailsPage';
import { InnovationPage } from './pages/Innovation/InnovationPage';
import { ComparePage } from './pages/Compare/ComparePage';
import { PricesPage } from './pages/Prices/PricesPage';
import { ImplementsPage } from './pages/Implements/ImplementsPage';
import { AboutPage } from './pages/About/AboutPage';
import { MediaPage } from './pages/Media/MediaPage';
import { BlogsPage } from './pages/Blogs/BlogsPage';
import { ContactPage } from './pages/Contact/ContactPage';
import { soundEngine } from './utils/soundDesign';

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export function App() {
  const [soundEnabled, setSoundEnabled] = useState(false);

  const handleToggleSound = () => {
    const next = soundEngine.toggle();
    setSoundEnabled(next);
  };

  return (
    <BrowserRouter>
      <ScrollToTopOnRoute />
      <div className="min-h-screen flex flex-col bg-[#050506] text-white">
        <Header soundEnabled={soundEnabled} onToggleSound={handleToggleSound} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tractors" element={<TractorsPage />} />
            <Route path="/tractors/:id" element={<TractorDetailsPage />} />
            <Route path="/innovation" element={<InnovationPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/prices" element={<PricesPage />} />
            <Route path="/implements" element={<ImplementsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/media" element={<MediaPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
