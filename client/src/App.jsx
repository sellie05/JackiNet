import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import BusinessDetailPage from './pages/BusinessDetailPage';
import SubmitPage from './pages/SubmitPage';
import AboutPage from './pages/AboutPage';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/business/:id" element={<BusinessDetailPage />} />
            <Route path="/submit" element={<SubmitPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <footer className="bg-navy-800 text-gray-400 text-sm text-center py-4 mt-auto">
          <p>
            &copy; {new Date().getFullYear()} JackiNet — Community-maintained business directory for Jacksonville, NC &amp; Onslow County.
            Data sourced from{' '}
            <a
              href="https://www.openstreetmap.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-400 hover:text-gold-500"
            >
              OpenStreetMap
            </a>{' '}
            contributors.
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
