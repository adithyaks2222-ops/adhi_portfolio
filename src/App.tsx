import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Loader } from './components/Common';
import Crosshair from './components/Crosshair';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { WorkDetailPage } from './pages/WorkDetailPage';
import { ContactPage } from './pages/ContactPage';
import {
  AboutPage,
  FaqPage,
  LabDetailPage,
  LabPage,
  LegalPage,
  NowPage,
  ProcessPage,
  ResumePage,
  ReviewsPage,
  ServiceDetailPage,
  ServicesPage,
  StackPage,
  UsesPage,
  WritingDetailPage,
  WritingPage,
} from './pages/SubPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Crosshair
        color="#ffffff"
        targetEffect="lock"
        thickness={1}
        opacity={0.85}
        smoothing={0.35}
        showCoordinates
        lineStyle="dotted"
        blendMode="difference"
        gap={10}
        fade={0.75}
      />
      <Loader />
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<WorkDetailPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/lab" element={<LabPage />} />
          <Route path="/lab/:slug" element={<LabDetailPage />} />
          <Route path="/writing" element={<WritingPage />} />
          <Route path="/writing/:slug" element={<WritingDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/stack" element={<StackPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/now" element={<NowPage />} />
          <Route path="/uses" element={<UsesPage />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/privacy" element={<LegalPage title="Privacy" />} />
          <Route path="/terms" element={<LegalPage title="Terms" />} />
          <Route path="/cookies" element={<LegalPage title="Cookies" />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
