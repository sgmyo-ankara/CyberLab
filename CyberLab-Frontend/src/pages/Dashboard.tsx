import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getActiveLabs } from '../services/api';
import { Lab } from '../services/types';
import { Link, useNavigate } from 'react-router-dom';


const StatSkeleton = () => (
  <div className="bg-cyber-card border border-white/5 p-6 rounded-2xl flex items-center justify-between animate-shimmer relative overflow-hidden">
    <div className="space-y-3">
      <div className="h-3 w-16 bg-white/5 rounded"></div>
      <div className="h-8 w-24 bg-white/10 rounded"></div>
    </div>
    <div className="h-10 w-10 bg-white/5 rounded-xl"></div>
  </div>
);

const LabSkeleton = () => (
  <div className="h-64 bg-cyber-card border border-white/5 rounded-2xl p-6 animate-shimmer relative overflow-hidden">
    <div className="flex justify-between mb-8">
      <div className="h-5 w-24 bg-white/5 rounded"></div>
      <div className="h-5 w-16 bg-white/5 rounded"></div>
    </div>
    <div className="space-y-4 mb-10">
      <div className="h-7 w-3/4 bg-white/10 rounded"></div>
      <div className="h-4 w-full bg-white/5 rounded"></div>
    </div>
    <div className="mt-auto pt-4 border-t border-white/5">
      <div className="h-4 w-28 bg-white/5 rounded"></div>
    </div>
  </div>
);

// --- MAIN DASHBOARD ---

const Dashboard: React.FC = () => {
  const { userData, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [activeLabs, setActiveLabs] = useState<Lab[]>([]);
  const [loadingLabs, setLoadingLabs] = useState(true);

  useEffect(() => {
    const fetchLabs = async () => {
      try {
        const labs = await getActiveLabs();
        setActiveLabs(labs);
      } catch (error) {
        console.error("Failed to fetch active labs", error);
      } finally {
        setLoadingLabs(false);
      }
    };
    fetchLabs();
  }, []);

  const isSyncing = authLoading || loadingLabs;

  return (
    <div className="max-w-7xl mx-auto py-6 px-6 space-y-10 animate-in fade-in duration-700">

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-5 border-b border-cyber-border pb-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Welcome back, <span className="text-cyber-primary">{userData?.username || 'Operator'}</span>
          </h1>
        </div>

        <div className="flex gap-6 font-mono">
          <div className="text-right border-r border-white/10 pr-4">
            <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Operator ID</p>
            <p className="text-xs text-cyber-primary">{userData?.user_id?.slice(0, 8) || 'SYNCING...'}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">System Status</p>
            <div className="flex items-center gap-1.5 justify-end">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              <p className="text-xs text-white uppercase font-bold">Live</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {isSyncing ? (
          <>
            <StatSkeleton />
            <StatSkeleton />
            <StatSkeleton />
          </>
        ) : (
          <>
            <div className="bg-cyber-card border border-cyber-border p-6 rounded-2xl flex items-center justify-between group hover:border-cyber-primary/30 transition-all">
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Global Rank</p>
                <p className="text-2xl font-black text-white mt-1 ">{userData?.rank || 'Novice'}</p>
              </div>
              <div className="h-10 w-10 bg-white/5 rounded-xl flex items-center justify-center text-cyber-primary group-hover:scale-110 transition-transform">
                <i className="fa-solid fa-medal"></i>
              </div>
            </div>

            <div className="bg-cyber-card border border-cyber-border p-6 rounded-2xl flex items-center justify-between group hover:border-cyber-secondary/30 transition-all">
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Total Points</p>
                <p className="text-2xl font-black text-white mt-1">{userData?.score?.toLocaleString() || 0}</p>
              </div>
              <div className="h-10 w-10 bg-white/5 rounded-xl flex items-center justify-center text-cyber-secondary group-hover:scale-110 transition-transform">
                <i className="fa-solid fa-trophy"></i>
              </div>
            </div>

            <div className="bg-cyber-card border border-cyber-border p-6 rounded-2xl flex items-center justify-between group hover:border-green-500/30 transition-all">
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Running Labs</p>
                <p className="text-2xl font-black text-white mt-1">{activeLabs.length}</p>
              </div>
              <div className="h-10 w-10 bg-white/5 rounded-xl flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
                <i className="fa-solid fa-bolt-lightning"></i>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-3 tracking-tight">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Active Sessions
          </h2>
          <Link to="/labs" className="text-[10px] font-black text-cyber-primary uppercase tracking-widest hover:underline">
            [ Open Catalog ]
          </Link>
        </div>

        {isSyncing ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <LabSkeleton />
            <LabSkeleton />
            <LabSkeleton />
          </div>
        ) : activeLabs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeLabs.map((lab) => (
              <div
                key={lab.id}
                onClick={() => navigate(`/labs/${lab.template_name}`)}
                className="group relative h-64 bg-cyber-card border border-cyber-primary/40 rounded-2xl p-6 transition-all duration-500 cursor-pointer overflow-hidden flex flex-col shadow-lg hover:shadow-cyber-primary/10"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[9px] font-black text-cyber-muted uppercase tracking-[0.15em] bg-white/5 px-2 py-1 rounded-md border border-white/5">
                    Instance_{lab.id.slice(0, 4)}
                  </span>
                  <div className="flex items-center gap-2 px-2 py-1 rounded-md bg-green-500/10 border border-green-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-[9px] font-black text-green-500 uppercase tracking-widest">RUNNING</span>
                  </div>
                </div>

                <div className="space-y-3 mb-8 flex-1">
                  <h3 className="text-lg font-bold text-white group-hover:text-cyber-primary transition-colors uppercase tracking-tight">
                    {lab.template_name.replace('-', '_')}
                  </h3>
                  <p className="text-xs text-gray-500 font-mono italic">
                    Target: <span className="text-white/60">{lab.subdomain}.pentestmap.io</span>
                  </p>
                </div>

                <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                   <span className="text-[10px] font-black text-cyber-primary uppercase tracking-widest flex items-center gap-2">
                      Resume Mission <i className="fa-solid fa-arrow-right-long group-hover:translate-x-2 transition-transform"></i>
                   </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/[0.01] border border-dashed border-white/10 rounded-3xl p-16 text-center space-y-4">
            <i className="fa-solid fa-server text-gray-800 text-3xl"></i>
            <p className="text-sm text-gray-500 font-mono italic">No active neural links found.</p>
            <Link to="/labs" className="mt-4 inline-block px-8 py-3 bg-cyber-primary text-black text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-cyan-400 transition-all">
              Launch Mission
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;