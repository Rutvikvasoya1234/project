
import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIConsultant from './components/AIConsultant';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Contact from './pages/Contact';
import StandardPage from './pages/StandardPage';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const BlogPage = () => (
  <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h1 className="text-5xl font-black mb-12 text-white">Insights & <span className="text-indigo-500">Alpha.</span></h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[1, 2, 3, 4, 5, 6].map(i => (
        <div key={i} className="glass rounded-3xl overflow-hidden group cursor-pointer border border-white/5">
          <div className="h-56 overflow-hidden">
            <img src={`https://picsum.photos/seed/post${i}/800/600`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="" />
          </div>
          <div className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-[10px] font-black uppercase text-indigo-400 bg-indigo-400/10 px-2 py-1 rounded">Trends</span>
              <span className="text-[10px] text-slate-500">Oct {i + 10}, 2023</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">How Digital Ecosystems are Evolving in 2024</h3>
            <p className="text-slate-400 text-sm line-clamp-3">The way users interact with brands is fundamentally changing. We break down the top metrics you need to watch this year...</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950">
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* About Routes */}
          <Route path="/about" element={<StandardPage />} />
          <Route path="/about/:slug" element={<StandardPage />} />
          
          {/* Services Routes */}
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          
          {/* Hire Routes */}
          <Route path="/hire/:slug" element={<StandardPage />} />
          
          {/* Solutions Routes */}
          <Route path="/solutions/:slug" element={<StandardPage />} />
          
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <AIConsultant />
    </div>
  );
};

export default App;
