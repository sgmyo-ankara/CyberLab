import React, { useEffect, useState } from 'react';
import { getLeaderboard } from '../services/api';
import { LeaderboardEntry } from '../services/types';
import { useAuth } from '../context/AuthContext';

const Leaderboard: React.FC = () => {
  const { userData } = useAuth();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await getLeaderboard();
      if (Array.isArray(data)) setLeaderboard(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const filteredData = leaderboard.filter(item => 
    (item?.username || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto py-10 px-6 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Leaderboard</h1>
          <p className="text-sm text-cyber-muted mt-1">Rankings are updated every 10 minutes.</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs"></i>
          <input 
            type="text" 
            placeholder="Search user..." 
            className="w-full bg-cyber-dark/50 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:border-cyber-primary/50 outline-none transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-cyber-muted font-mono text-xs animate-pulse">Data is being synchronized...</div>
      ) : (
        <div className="bg-cyber-card border border-white/5 rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/[0.02] text-cyber-muted text-[11px] uppercase tracking-wider border-b border-white/5">
                <th className="px-6 py-4 font-semibold w-16">#</th>
                <th className="px-6 py-4 font-semibold">User</th>
                <th className="px-6 py-4 font-semibold hidden sm:table-cell">Level</th>
                <th className="px-6 py-4 font-semibold text-right">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredData.map((entry, index) => {
                const isMe = entry?.user_id === userData?.user_id;
                return (
                  <tr key={entry.user_id || index} className={`transition-colors hover:bg-white/[0.02] ${isMe ? 'bg-cyber-primary/[0.03]' : ''}`}>
                    <td className="px-6 py-4">
                      <span className={`text-sm font-mono ${index < 3 ? 'text-cyber-primary font-bold' : 'text-gray-500'}`}>
                        {(index + 1).toString().padStart(2, '0')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-bold text-gray-400">
                          {entry?.avatar_url ? (
                            <img src={entry.avatar_url} className="w-full h-full object-cover rounded" alt="" />
                          ) : (
                            entry?.username?.charAt(0).toUpperCase() ?? '?'
                          )}
                        </div>
                        <span className={`text-sm ${isMe ? 'font-bold text-white' : 'text-gray-300'}`}>
                          {entry?.username ?? 'Anonymous'}
                          {isMe && <span className="ml-2 text-[10px] text-cyber-primary opacity-70">(You)</span>}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      <span className="text-[11px] text-cyber-muted px-2 py-0.5 bg-white/5 rounded border border-white/10">
                        {entry?.rank || 'Novice'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-mono font-bold text-white">
                        {entry?.score?.toLocaleString() ?? 0}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;