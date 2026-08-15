import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { CmsProvider } from './context/CmsContext';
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

function MainLayout() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState(null);

  const openQuote = (service = null) => {
    setQuoteService(service);
    setQuoteOpen(true);
  };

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

export default function App() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <CmsProvider>
      {isAdmin ? (
        <AdminPage />
      ) : (
        <MainLayout />
      )}
    </CmsProvider>
  );
}
