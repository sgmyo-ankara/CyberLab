import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    platform: [
      { name: 'Dashboard', path: '/dashboard' },
      { name: 'Labs', path: '/labs' },
      { name: 'Training', path: '/training' },
      { name: 'Leaderboard', path: '/leaderboard' },
    ],
    support: [
      { name: 'Help Center', path: '/help' },
      { name: 'Documentation', path: '/docs' },
      { name: 'Status', path: '/status' },
      { name: 'Contact Us', path: '/contact' },
    ],
    legal: [
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' },
      { name: 'Cookie Policy', path: '/cookies' },
    ],
  };

  return (
    <footer className="w-full bg-cyber-dark border-t border-white/[0.03] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">

          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="relative flex items-center gap-3 group w-fit">
              <img
                src="/logo.png"
                alt="CyberLab Logo"
                className="h-10 w-10"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white">
                  Cyber<span className="text-cyber-primary">Lab</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-cyber-muted font-black">Secure the future</span>
              </div>
            </Link>
            <p className="text-sm text-cyber-muted max-w-xs leading-relaxed">
              A cybersecurity training platform developed by a young team. Test yourself with real-world scenarios and take your place in the community.
            </p>
            {/* Sosyal Medya İkonları */}
            <div className="flex gap-4">
              {['twitter', 'github', 'linkedin', 'discord'].map((social) => (
                <a
                  key={social}
                  href={`#${social}`}
                  className="w-10 h-10 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center text-cyber-muted hover:text-cyber-primary hover:border-cyber-primary/30 transition-all"
                >
                  <i className={`fa-brands fa-${social}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Hızlı Linkler */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Platform</h4>
            <ul className="space-y-4">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-cyber-muted hover:text-cyber-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destek */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Resources</h4>
            <ul className="space-y-4">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-cyber-muted hover:text-cyber-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Legal</h4>
            <ul className="space-y-4">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-cyber-muted hover:text-cyber-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Alt Bilgi - Copyright */}
        <div className="pt-8 border-t border-white/[0.03] flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-xs text-cyber-muted">
            <span>© {currentYear} CyberLab Global Inc.</span>
            <span className="hidden md:inline">•</span>
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              All Systems Operational
            </span>
          </div>

          <div className="flex items-center gap-1 text-[11px] font-bold text-cyber-muted uppercase tracking-[0.2em]">
            Built with <i className="fa-solid fa-heart text-red-500 mx-1"></i> for the CyberLab Community
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;