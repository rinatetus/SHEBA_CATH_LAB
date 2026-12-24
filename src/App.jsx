import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { SHOW_REVIEW_NOTES } from './config.js';
import { useI18n } from './i18n/index.jsx';
import Sidebar from './components/Sidebar.jsx';
import Ticker from './components/Ticker.jsx';
import Footer from './components/Footer.jsx';
import PulseLine from './components/PulseLine.jsx';
import useReveal from './components/useReveal.js';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import { ProceduresIndex, ProcedureGroup } from './pages/Procedures.jsx';
import { PhysiciansIndex, PhysicianProfile } from './pages/Physicians.jsx';
import { ContactPage, ReviewPage } from './pages/Misc.jsx';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { d } = useI18n();
  useReveal();
  return (
    <div className="layout">
      <PulseLine variant="bg" />
      <Sidebar />
      <div className="main">
        <ScrollManager />
        {SHOW_REVIEW_NOTES && (
          <p className="draft-bar" role="note">{d.ui.draftBar}</p>
        )}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/procedures" element={<ProceduresIndex />} />
            <Route path="/procedures/:groupId" element={<ProcedureGroup />} />
            <Route path="/physicians" element={<PhysiciansIndex />} />
            <Route path="/physicians/:slug" element={<PhysicianProfile />} />
            <Route path="/review" element={<ReviewPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Ticker />
        <Footer />
      </div>
    </div>
  );
}
