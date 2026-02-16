import React from 'react';
import { useNavigate } from 'react-router-dom';
import { trainingContent } from '../content/training';

const Training: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto py-10 px-6 space-y-10 animate-in fade-in duration-700">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Training <span className="text-cyber-primary">Academy</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            "Think like a hunter, secure like a fortress."
          </p>
        </div>
        <div className="text-[10px] font-mono text-gray-600 uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/5">
          {trainingContent.length} Modules Loaded
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trainingContent.map((t) => (
          <div
            key={t.slug}
            onClick={() => navigate(`/training/${t.slug}`)}
            className="group relative h-64 bg-cyber-card border border-white/5 rounded-2xl p-6 transition-all duration-500 cursor-pointer overflow-hidden flex flex-col hover:bg-white/[0.02] hover:border-cyber-primary/30 shadow-xl"
          >
            <div className="flex justify-between items-start mb-4 relative z-10">
              <span className="text-[9px] font-black text-cyber-muted uppercase tracking-[0.15em] bg-white/5 px-2 py-1 rounded border border-white/5">
                {t.level}
              </span>
              <i className="fa-solid fa-book-open text-[10px] text-gray-600 group-hover:text-cyber-primary transition-colors"></i>
            </div>

            <div className="flex-1 relative z-10 space-y-2 transition-transform duration-300 group-hover:-translate-y-1">
              <h2 className="text-lg font-bold text-white group-hover:text-cyber-primary transition-colors tracking-tight uppercase italic leading-tight">
                {t.title}
              </h2>
              <p className="text-[13px] text-gray-500 line-clamp-3 leading-relaxed font-medium italic group-hover:text-gray-400">
                {t.sections.find(s => s.type === 'paragraph')?.content || "Technical module documentation."}
              </p>
            </div>

            <div className="relative mt-auto h-8 overflow-hidden border-t border-white/5 pt-4">
              <div className="flex items-center justify-between transition-all duration-300 transform group-hover:-translate-y-12">
                <span className="text-[9px] font-bold text-gray-600 uppercase tracking-widest flex items-center gap-1.5 font-mono">
                  <i className="fa-regular fa-clock opacity-50"></i>
                  {t.readTime}
                </span>
                <i className="fa-solid fa-chevron-right text-[9px] text-gray-700"></i>
              </div>

              <div className="absolute inset-0 top-4 flex items-center justify-center transition-all duration-300 transform translate-y-12 group-hover:translate-y-0">
                <span className="text-[10px] font-black text-cyber-primary uppercase tracking-[0.2em] flex items-center gap-2">
                  READ MODULE
                  <i className="fa-solid fa-arrow-right-long animate-pulse"></i>
                </span>
              </div>
            </div>

            <i className="fa-solid fa-graduation-cap absolute -bottom-4 -right-4 text-6xl text-white/[0.01] group-hover:text-cyber-primary/[0.03] transition-colors duration-500 pointer-events-none"></i>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Training;