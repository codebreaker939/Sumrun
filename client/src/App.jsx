import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import ProjectDetailPage from './pages/ProjectDetailPage.jsx';
import ClientelePage from './pages/ClientelePage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import { api } from './services/api.js';

export default function App() {
  const [company, setCompany] = useState(null);

  const loadCompany = async () => {
    try {
      const data = await api.getCompany();
      setCompany(data);
    } catch (err) {
      console.error('Failed to load company profile:', err);
    }
  };

  useEffect(() => {
    loadCompany();
  }, []);

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout company={company} />}>
          <Route index element={<HomePage company={company} />} />
          <Route path="/about" element={<AboutPage company={company} />} />
          <Route path="/services" element={<ServicesPage company={company} />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/clientele" element={<ClientelePage company={company} />} />
          <Route path="/contact" element={<ContactPage company={company} />} />
          <Route path="/admin" element={<AdminPage onCompanyUpdated={loadCompany} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}

