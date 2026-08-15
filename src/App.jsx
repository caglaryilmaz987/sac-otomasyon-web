import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { CmsProvider, useCms } from './context/CmsContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import QuoteCalculator from './components/QuoteCalculator';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';
import GalleryPage from './pages/GalleryPage';

function AppShell() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState(null);
  const location = useLocation();
  const { cms } = useCms();

  const isAdmin = location.pathname.startsWith('/admin');

  const openQuote = (service = null) => {
    setQuoteService(service);
    setQuoteOpen(true);
  };

  if (isAdmin) {
    return (
      <CmsWrapper>
        <AdminPage />
      </CmsWrapper>
    );
  }

  return (
    <div className="flex flex-col min-h-screen relative">
      <Navbar onOpenQuote={() => openQuote()} />

      <main className="flex-1 relative z-10">
        <Routes>
          <Route path="/" element={<HomePage onOpenQuote={openQuote} />} />
          <Route path="/hizmetler" element={<ServicesPage />} />
          <Route path="/hizmetler/:id" element={<ServiceDetailPage onOpenQuote={openQuote} />} />
          <Route path="/projeler" element={<ProjectsPage />} />
          <Route path="/galeri" element={<GalleryPage />} />
          <Route path="/hakkimizda" element={<AboutPage />} />
          <Route path="/iletisim" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<HomePage onOpenQuote={openQuote} />} />
        </Routes>
      </main>

      <Footer />

      <QuoteCalculator
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        initialService={quoteService}
      />
    </div>
  );
}

function CmsWrapper({ children }) {
  return children;
}

export default function App() {
  return (
    <CmsProvider>
      <Routes>
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/*" element={<AppShell />} />
      </Routes>
    </CmsProvider>
  );
}
