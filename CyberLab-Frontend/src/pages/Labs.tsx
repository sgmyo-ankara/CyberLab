import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTemplates, getActiveLabs } from '../services/api';
import { Lab, Template } from '../services/types';

const Labs: React.FC = () => {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [activeLabs, setActiveLabs] = useState<Lab[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [tpls, labs] = await Promise.all([getTemplates(), getActiveLabs()]);
      setTemplates(tpls || []);
      setActiveLabs(labs || []);
    } catch (err) {
      console.error('Failed to load labs', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredTemplates = templates.filter(t => {
    const q = searchTerm.toLowerCase();
    return (
      (t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)) &&
      (selectedCategory === 'All' || t.category === selectedCategory)
    );
  });

  const categories = ['All', ...new Set(templates.map(t => t.category))];

  return (
    <div className="max-w-7xl mx-auto py-10 px-6 space-y-10">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight ">
            Challenges
          </h1>
          <p className="text-sm text-gray-500 mt-1">Select your training scenarios and start your session.</p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto font-mono">
          <div className="relative flex-1">
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 text-[10px]"></i>
            <input
              type="text"
              placeholder="CHALLENGE_SEARCH..."
              className="w-full md:w-64 bg-white/[0.03] border border-white/10 rounded-lg pl-9 pr-4 py-2 text-[12px] text-white focus:border-cyber-primary/40 outline-none transition-colors uppercase"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          
          <select
            className="bg-white/[0.03] border border-white/10 rounded-lg px-3 py-2 text-[12px] text-gray-400 outline-none hover:text-white transition-colors cursor-pointer uppercase font-bold"
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
          >
            {categories.map(c => (
              <option key={c} value={c} className="bg-cyber-dark text-white">
                {c === 'All' ? 'ALL_CATEGORIES' : c.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="py-24 text-center">
          <div className="w-6 h-6 border-2 border-white/5 border-t-cyber-primary rounded-full animate-spin mx-auto mb-4"></div>
          <span className="text-[10px] font-mono text-gray-600 tracking-[0.3em] uppercase">DATA_SYNCHRONIZATION...</span>
        </div>
      ) : filteredTemplates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
          {filteredTemplates.map(template => {
            const activeLab = activeLabs.find(
              l => l.template_name === template.name && l.status === 'running'
            );

            return (
              <div
                key={template.name}
                onClick={() => navigate(`/labs/${template.name}`)}
                className={`group relative h-64 bg-cyber-card border rounded-2xl p-6 transition-all duration-500 cursor-pointer overflow-hidden flex flex-col ${
                  activeLab ? 'border-cyber-primary/40 shadow-[0_0_20px_rgba(var(--cyber-primary-rgb),0.05)]' : 'border-white/5'
                }`}
              >
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <span className="text-[9px] font-black text-cyber-muted uppercase tracking-[0.15em] bg-white/5 px-2 py-1 rounded-md border border-white/5">
                    {template.category}
                  </span>
                  
                  <div className="flex gap-2">
                    {activeLab?.is_solved && (
                      <div className="px-2 py-1 rounded-md bg-green-500/10 border border-green-500/20">
                         <i className="fa-solid fa-check text-[9px] text-green-500"></i>
                      </div>
                    )}
                    {activeLab && (
                      <div className="flex items-center gap-2 px-2 py-1 rounded-md bg-cyber-primary/10 border border-cyber-primary/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyber-primary animate-pulse"></span>
                        <span className="text-[9px] font-black text-cyber-primary uppercase tracking-widest text-nowrap">RUNNING</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex-1 relative z-10 transition-transform duration-300 group-hover:-translate-y-1">
                  <h3 className="text-lg font-bold text-white group-hover:text-cyber-primary transition-colors">
                    {template.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2 line-clamp-3 leading-relaxed font-medium italic group-hover:text-gray-400">
                    {template.description}
                  </p>
                </div>

                <div className="relative mt-auto h-8 overflow-hidden border-t border-white/5 pt-4">
                  <div className="flex items-center justify-between transition-all duration-300 transform group-hover:-translate-y-12">
                    <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest flex items-center gap-1.5">
                      <i className="fa-solid fa-trophy text-cyber-secondary opacity-50"></i>
                      CHALLENGE START
                    </span>
                    <i className="fa-solid fa-chevron-right text-[10px] text-gray-700"></i>
                  </div>

                  <div className="absolute inset-0 top-4 flex items-center justify-center transition-all duration-300 transform translate-y-12 group-hover:translate-y-0">
                    <span className="text-[11px] font-black text-cyber-primary uppercase tracking-[0.2em] flex items-center gap-2">
                      ACCESS SYSTEM
                      <i className="fa-solid fa-arrow-right-long animate-pulse"></i>
                    </span>
                  </div>
                </div>

                <i className="fa-solid fa-shield-halved absolute -bottom-4 -right-4 text-7xl text-white/[0.01] group-hover:text-cyber-primary/[0.03] transition-colors duration-500 pointer-events-none"></i>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-20 flex flex-col items-center justify-center border border-dashed border-white/10 rounded-3xl bg-white/[0.01] animate-in zoom-in-95 duration-500">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
            <i className="fa-solid fa-magnifying-glass text-gray-600 text-xl"></i>
          </div>
          <h3 className="text-white font-bold text-lg">No Results Found</h3>
          <p className="text-gray-500 text-sm mt-1 max-w-xs text-center">
            No lab scenario matches the search term "{searchTerm}".
          </p>
          <button 
            onClick={() => {setSearchTerm(''); setSelectedCategory('All');}}
            className="mt-6 text-xs font-black text-cyber-primary uppercase tracking-widest hover:underline"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Labs;