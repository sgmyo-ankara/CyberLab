import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const { userData, logout } = useAuth();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Labs', path: '/labs' },
    { name: 'Training', path: '/training' },
    { name: 'Leaderboard', path: '/leaderboard' },
    { name: 'About', path: '/about' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="w-full sticky top-0 z-50 bg-cyber-dark/60 backdrop-blur-xl border-b border-white/[0.03]">
      {/* İnce interaktif üst ışık çizgisi */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber-primary/40 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">

          {/* Logo Bölümü */}
          <Link to="/" className="relative flex items-center gap-3 group">
            <div className="relative h-10 w-10">
              <div className="absolute inset-0 bg-cyber-primary blur-md opacity-20"></div>
              <img
                src="/logo.png"
                alt="CyberLab Logo"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-white group-hover:text-cyber-primary transition-colors">
                Cyber<span className="opacity-70">Lab</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-cyber-muted -mt-1 font-black">Platform</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onMouseEnter={() => setHoveredPath(link.path)}
                onMouseLeave={() => setHoveredPath(null)}
                className={`relative px-5 py-2.5 rounded-full text-[13px] font-semibold tracking-wide transition-all duration-300 ${isActive(link.path) ? 'text-white' : 'text-cyber-muted hover:text-gray-200'
                  }`}
              >
                {(isActive(link.path) || hoveredPath === link.path) && (
                  <div
                    className={`absolute inset-0 rounded-full -z-10 transition-all duration-300 ${isActive(link.path)
                      ? 'bg-white/[0.08] border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]'
                      : 'bg-white/[0.03]'
                      }`}
                  />
                )}
                {link.name}
              </Link>
            ))}
          </div>

          {/* Sağ Panel */}
          <div className="flex items-center gap-6">
            {/* Minimal Skor Göstergesi */}
            <div className="hidden sm:flex flex-col items-end gap-0.5">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-cyber-secondary animate-pulse"></div>
                <span className="text-[10px] font-bold text-cyber-muted uppercase tracking-widest">Global XP</span>
              </div>
              <span className="text-sm font-mono font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-cyber-muted">
                {userData?.score?.toLocaleString() || 0}
              </span>
            </div>

            {/* Ayırıcı */}
            <div className="hidden sm:block w-px h-8 bg-white/5"></div>

            {/* Profil Bölümü */}
            <div className="relative group">
              <button className="flex items-center gap-3 focus:outline-none">
                <div className="relative">
                  <div className="absolute inset-0 bg-cyber-primary rounded-full blur-sm opacity-0 group-hover:opacity-30 transition-opacity"></div>
                  <div className="relative h-10 w-10 rounded-full border-2 border-white/5 group-hover:border-cyber-primary/50 transition-colors p-0.5">
                    <div className="h-full w-full rounded-full bg-cyber-dark overflow-hidden">
                      {userData?.avatar_url ? (
                        <img src={userData.avatar_url} alt="Profile" className="h-full w-full object-cover" />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-cyber-card to-cyber-dark text-white font-bold text-xs">
                          {userData?.username?.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="hidden lg:flex flex-col items-start leading-tight">
                  <span className="text-sm font-bold text-white group-hover:text-cyber-primary transition-colors">
                    {userData?.username}
                  </span>
                  <span className="text-[10px] font-bold text-gray-500">{userData?.rank || 'Unknown'}</span>
                </div>
              </button>

              {/* Dropdown - Modern Cam Menü */}
              <div className="absolute right-0 mt-4 w-60 origin-top-right rounded-2xl bg-cyber-dark backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] py-3 invisible group-hover:visible opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-300 z-[60]">
                <div className="px-5 py-2 mb-2">
                  <p className="text-[10px] uppercase tracking-widest text-cyber-muted font-bold">Account</p>
                </div>
                <Link to="/profile" className="flex items-center gap-3 px-5 py-3 text-[13px] text-gray-300 hover:bg-white/5 hover:text-white transition-all">
                  <div className="w-8 h-8 rounded-lg bg-cyber-primary/10 flex items-center justify-center">
                    <i className="fa-solid fa-user-gear text-cyber-primary"></i>
                  </div>
                  Dashboard Profile
                </Link>
                <div className="h-px bg-white/5 my-2"></div>
                <button
                  onClick={() => logout()}
                  className="flex items-center gap-3 w-full px-5 py-3 text-[13px] text-red-400 hover:bg-red-500/10 transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
                    <i className="fa-solid fa-power-off"></i>
                  </div>
                  Logout Session
                </button>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white"
            >
              <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars-staggered'}`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Minimalist Slide */}
      <div className={`lg:hidden transition-all duration-500 ease-in-out overflow-hidden bg-cyber-card/98 backdrop-blur-3xl ${isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-6 py-8 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className={`flex items-center justify-between px-6 py-4 rounded-2xl text-lg font-bold ${isActive(link.path) ? 'bg-cyber-primary/10 text-cyber-primary border border-cyber-primary/20' : 'text-gray-400 border border-transparent'
                }`}
            >
              {link.name}
              <i className="fa-solid fa-chevron-right text-[10px] opacity-50"></i>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;