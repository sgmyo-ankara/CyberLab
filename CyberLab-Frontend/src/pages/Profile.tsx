import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateUserProfile } from '../services/api';

const Profile: React.FC = () => {
  const { userData, refreshUserData } = useAuth();
  const [username, setUsername] = useState(userData?.username || '');
  // const [avatarUrl, setAvatarUrl] = useState(userData?.avatar_url || '');
  const avatarUrl = null; // avatar geçici olarak kapalı
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      await updateUserProfile({
        username: username,
      });
      await refreshUserData();
      setMessage({ type: 'success', text: 'Profiliniz başarıyla güncellendi.' });
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'Güncelleme sırasında bir hata oluştu.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6 space-y-8">
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Profile
        </h1>
        <p className="text-md text-cyber-muted mt-1 tracking-tight">Edit your username and profile picture.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        <div className="lg:col-span-1">
          <div className="bg-cyber-card border border-white/5 rounded-2xl p-6 text-center shadow-2xl sticky top-24">
            <div className="relative inline-block mb-6">
              <div className="h-28 w-28 rounded-2xl bg-white/5 border border-white/10 p-1">
                <div className="h-full w-full rounded-xl bg-cyber-dark overflow-hidden flex items-center justify-center border border-white/5">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Preview" className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-4xl font-black text-cyber-primary">
                      {username?.charAt(0).toUpperCase() || '?'}
                    </span>
                  )}
                </div>
              </div>
              <div className="absolute -bottom-2 right-1/2 translate-x-1/2 bg-cyber-dark border border-cyber-primary/50 text-cyber-primary text-[9px] font-black px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-primary animate-pulse"></span>
                ACTIVE
              </div>
            </div>

            <h2 className="text-xl font-bold text-white truncate px-2">{"@" + userData?.username}</h2>
            <p className="text-[10px] text-cyber-muted font-black uppercase tracking-[0.2em] mt-1 mb-8">Verified</p>

            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-white/[0.02] rounded-xl border border-white/5">
                <span className="text-[10px] text-cyber-muted uppercase font-bold">Total Score</span>
                <span className="text-sm font-mono font-bold text-white">{userData?.score?.toLocaleString() || 0}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/[0.02] rounded-xl border border-white/5">
                <span className="text-[10px] text-cyber-muted uppercase font-bold">Rank</span>
                <span className="text-sm font-mono font-bold text-cyber-secondary italic">{userData?.rank || 'Novice'}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-cyber-card border border-white/5 rounded-2xl p-8 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-8">

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Username</label>
                  <span className="text-[10px] text-cyber-muted font-mono">ID: {userData?.user_id?.slice(0, 8) || 'N/A'}</span>
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-cyber-dark/50 border border-white/10 rounded-xl px-5 py-3.5 text-sm text-white focus:border-cyber-primary/50 focus:bg-white/[0.02] outline-none transition-all shadow-inner"
                  placeholder="Your username"
                  required
                />
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Profile Picture (URL)</label>
                <div className="relative group">
                  <i className="fa-solid fa-link absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs group-focus-within:text-cyber-primary transition-colors"></i>
                  <input
                    type="url"
                    value={avatarUrl || ''}
                    disabled
                    placeholder="Avatar upload temporarily disabled"
                    className="w-full bg-cyber-dark/50 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white focus:border-cyber-primary/50 focus:bg-white/[0.02] outline-none transition-all shadow-inner"
                  />
                </div>
                <p className="text-[11px] text-yellow-400 italic leading-relaxed">
                  Profile pictures are temporarily disabled. Coming back with Cloudflare R2.
                </p>
              </div>

              {message && (
                <div className={`p-4 rounded-xl text-xs font-bold flex items-center gap-3 animate-in fade-in slide-in-from-top-2 border ${message.type === 'success'
                  ? 'bg-green-500/10 text-green-400 border-green-500/20'
                  : 'bg-red-500/10 text-red-400 border-red-500/20'
                  }`}>
                  <div className={`w-2 h-2 rounded-full ${message.type === 'success' ? 'bg-green-500' : 'bg-red-500'} shadow-[0_0_10px_current]`}></div>
                  {message.text}
                </div>
              )}

              <div className="flex justify-end pt-4 border-t border-white/5">
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative px-10 py-4 bg-cyber-primary text-cyber-dark font-black rounded-xl transition-all disabled:opacity-50 text-[11px] uppercase tracking-[0.2em] overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform"></div>
                  <span className="relative flex items-center gap-2">
                    {loading ? (
                      <i className="fa-solid fa-spinner fa-spin"></i>
                    ) : (
                      <>
                        <i className="fa-solid fa-shield-check"></i>
                        Save Changes
                      </>
                    )}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;