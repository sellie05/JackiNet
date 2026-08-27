import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import AmbientBackground from './components/AmbientBackground';
import NavBar from './components/NavBar';
import SubscribeModal from './components/SubscribeModal';
import Landing from './pages/Landing';
import Curated from './pages/Curated';
import General from './pages/General';
import Coop from './pages/Coop';
import Watch from './pages/Watch';
import CreatorProfile from './pages/CreatorProfile';

export default function App() {
  const [subscribeOpen, setSubscribeOpen] = useState(false);

  return (
    <div className="relative min-h-screen">
      <AmbientBackground />
      <div className="relative z-10">
        <NavBar onSubscribeClick={() => setSubscribeOpen(true)} />
        <main className="max-w-6xl mx-auto px-6 py-10">
          <Routes>
            <Route path="/" element={<Landing onSubscribeClick={() => setSubscribeOpen(true)} />} />
            <Route path="/curated" element={<Curated />} />
            <Route path="/general" element={<General />} />
            <Route path="/coop" element={<Coop />} />
            <Route path="/watch/:id" element={<Watch />} />
            <Route path="/creator/:id" element={<CreatorProfile />} />
          </Routes>
        </main>
        <footer className="max-w-6xl mx-auto px-6 pb-10 text-xs text-white/30">
          Shilpi — a creator- and viewer-owned worker cooperative. MVP demo.
        </footer>
      </div>
      <SubscribeModal open={subscribeOpen} onClose={() => setSubscribeOpen(false)} />
    </div>
  );
}
