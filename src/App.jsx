import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import TopBanner from './client/components/Header/TopBar';
import Header from './client/components/Header/Header';
import HomePage from './client/pages/HomePage';
import Footer from './client/components/Footer/Footer';
import AboutPage from './client/pages/AboutPage';
import TeamPage from './client/pages/TeamPage';
import AchievementPage from './client/pages/AchievementPage';
import CertificationPage from './client/pages/CertificationPage';
import BlogPage from './client/pages/BlogPage';
import GalleryPage from './client/pages/GalleryPage';
import ProjectsPage from './client/pages/ProjectsPage';
import ContactPage from './client/pages/ContactPage';
import DonationPage from './client/pages/DonationPage';
import AuthPage from './client/pages/AuthPage';
import ScrollToTop from './client/components/ScrollToTop';
// import AuthPage from './client/pages/AuthPage'; // Assuming this is your auth component

const App = () => {
  const location = useLocation();

  // Define routes where Header/Footer/TopBanner should NOT appear
  const hideOnRoutes = ['/user/auth'];
  const shouldHide = hideOnRoutes.includes(location.pathname);

  return (
    <>
      {/* Conditionally show Header components */}
      {!shouldHide && (
        <>
          <TopBanner />
          <Header />
          <ScrollToTop />
        </>
      )}

      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path='/achievements' element={<AchievementPage />} />
          <Route path='/certifications' element={<CertificationPage />} />
          <Route path='/blogs' element={<BlogPage />} />
          <Route path='/gallery' element={<GalleryPage />} />
          <Route path='/projects' element={<ProjectsPage />} />
          <Route path='/contact' element={<ContactPage />} />
             <Route path="/donation" element={<DonationPage />} />

          <Route path="/user/auth" element={<AuthPage />} />
          {/* Add other routes here */}
        </Routes>
      </main>

      {/* Conditionally show Footer */}
      {!shouldHide && <Footer />}
    </>
  );
};

export default App;