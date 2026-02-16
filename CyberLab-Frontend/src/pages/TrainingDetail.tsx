import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { trainingContent } from '../content/training';

const TrainingDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const training = trainingContent.find(t => t.slug === slug);

  useEffect(() => {
    if (!training) {
      navigate('/training', { replace: true });
    }
  }, [training, navigate]);

  if (!training) return null;

  return (
    <div className="max-w-6xl mx-auto py-10 px-6 space-y-8 animate-in fade-in duration-700">
      
      <div className="flex items-center justify-between border-b border-white/5 pb-6">
        <button
          onClick={() => navigate('/training')}
          className="group flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest hover:text-cyber-primary transition-colors"
        >
          <i className="fa-solid fa-arrow-left-long transition-transform group-hover:-translate-x-1"></i>
          Back to Academy
        </button>

        <div className="flex items-center gap-4 text-[10px] font-bold text-gray-600 uppercase tracking-widest">
          <span className="flex items-center gap-2">
            <i className="fa-regular fa-clock"></i> {training.readTime}
          </span>
          <span className="px-2 py-0.5 bg-white/5 rounded border border-white/10 text-cyber-primary">
            {training.level}
          </span>
        </div>
      </div>

      <div className="bg-cyber-card border border-white/5 rounded-[2rem] p-8 md:p-14 shadow-2xl relative overflow-hidden text-left">
        
        <div className="relative z-10 mb-12 border-b border-white/5 pb-8">
          <h1 className="text-4xl font-bold text-white tracking-tight leading-tight italic uppercase">
            {training.title}
          </h1>
          <div className="h-1 w-16 bg-cyber-primary mt-6 rounded-full"></div>
        </div>

        <div className="space-y-8 relative z-10">
          {training.sections.map((section: any, i: number) => {
            switch (section.type) {
              case 'paragraph':
              case 'text':
                return (
                  <p key={i} className="text-gray-400 leading-relaxed font-medium text-base">
                    {section.content}
                  </p>
                );

              case 'list':
                return (
                  <ul key={i} className="space-y-4 ml-2">
                    {section.items.map((it: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-4 text-gray-400 group text-left">
                        <div className="mt-2.5 w-1.5 h-1.5 rounded-full bg-cyber-primary/40 group-hover:bg-cyber-primary transition-colors shrink-0"></div>
                        <span className="font-medium leading-relaxed">{it}</span>
                      </li>
                    ))}
                  </ul>
                );

              case 'code':
                return (
                  <div key={i} className="relative group my-8">
                    <div className="absolute -top-3 left-6 px-3 py-1 bg-[#0a0a0a] border border-white/10 rounded text-[9px] font-mono text-gray-500 uppercase tracking-widest z-20">
                      Console Output
                    </div>
                    <pre className="bg-black/40 border border-white/5 p-8 rounded-2xl font-mono text-sm text-cyber-secondary overflow-x-auto relative z-10 text-left">
                      <code>{section.content}</code>
                    </pre>
                  </div>
                );

              case 'warning':
              case 'note':
                return (
                  <div key={i} className="flex gap-4 p-6 bg-red-500/5 border-l-2 border-red-500/30 rounded-r-xl italic text-sm text-gray-400 leading-relaxed text-left">
                    <i className="fa-solid fa-triangle-exclamation text-red-500/50 mt-1"></i>
                    {section.content}
                  </div>
                );

              default:
                return null;
            }
          })}
        </div>

        <i className="fa-solid fa-book-open absolute -bottom-10 -right-10 text-[200px] text-white/[0.01] pointer-events-none"></i>
      </div>
    </div>
  );
};

export default TrainingDetail;