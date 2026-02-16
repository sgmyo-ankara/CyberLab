import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-6 overflow-hidden relative bg-cyber-dark">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyber-primary/10 rounded-full blur-[120px] -z-10"></div>
      
      <div className="max-w-3xl w-full text-center relative">
        
        <div className="absolute -left-32 top-1/2 -translate-y-1/2 text-cyber-primary/10 text-left font-mono text-[10px] hidden 2xl:block select-none pointer-events-none">
          {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} className="whitespace-nowrap">0x000{i}_NULL_PTR_ERROR_404</div>
          ))}
        </div>

        <div className="space-y-6 relative z-10">
          <div className="inline-block px-4 py-1.5 bg-red-500/10 border border-red-500/20 rounded-full">
             <span className="text-red-400 text-[10px] font-black uppercase tracking-[0.4em]">Connection Interrupted</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight">
            Access Denied: <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyber-primary to-cyber-secondary uppercase">
              Unknown Dir
            </span>
          </h2>
          
          <p className="text-cyber-muted text-base md:text-lg max-w-lg mx-auto leading-relaxed font-medium">
            The resource you are looking for is not found in system logs. It may have been blocked by the firewall or deleted.
          </p>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/dashboard"
            className="w-full sm:w-auto px-10 py-4 bg-cyber-primary text-cyber-dark font-black rounded-2xl hover:shadow-[0_0_30px_rgba(var(--cyber-primary-rgb),0.4)] hover:-translate-y-1 transition-all duration-300 uppercase tracking-widest text-sm flex items-center justify-center gap-3"
          >
            <i className="fa-solid fa-terminal"></i>
            Dashboard
          </Link>
          
          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto px-10 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center gap-3 group"
          >
            <i className="fa-solid fa-chevron-left group-hover:-translate-x-1 transition-transform"></i>
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;