import { NavLink } from 'react-router-dom';

const linkBase =
  'px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300';

export default function NavBar({ onSubscribeClick }) {
  return (
    <header className="glass-nav sticky top-0 z-30">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
        <NavLink to="/" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-2xl bg-gradient-to-br from-violet-400 to-cyan-300 shadow-lg shadow-violet-500/30" />
          <span className="text-lg font-semibold tracking-tight">Shilpi</span>
        </NavLink>

        <nav className="hidden sm:flex items-center gap-1 glass glass-pill px-1 py-1">
          {[
            ['/curated', 'Curated'],
            ['/general', 'General'],
            ['/coop', 'Co-op'],
          ].map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `${linkBase} ${
                  isActive
                    ? 'bg-white/90 text-black shadow'
                    : 'text-white/75 hover:text-white'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <button onClick={onSubscribeClick} className="liquid-btn px-5 py-2 text-sm">
          Join Shilpi
        </button>
      </div>
    </header>
  );
}
