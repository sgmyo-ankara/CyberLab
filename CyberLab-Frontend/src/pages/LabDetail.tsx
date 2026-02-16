import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getLabByTemplate, startLab, stopLab, submitFlag } from '../services/api';
import Countdown from '../components/Countdown';
import { useAuth } from '../context/AuthContext';

const CyberAlert = ({ message, type, onClose }: { message: string, type: 'success' | 'error', onClose: () => void }) => (
  <div className={`flex items-center justify-between p-4 rounded-xl border animate-in fade-in slide-in-from-top-4 duration-300 ${
    type === 'success' 
    ? 'bg-green-500/10 border-green-500/20 text-green-400' 
    : 'bg-red-500/10 border-red-500/20 text-red-400'
  }`}>
    <div className="flex items-center gap-3">
      <i className={`fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-triangle-exclamation'}`}></i>
      <span className="text-[10px] font-black uppercase tracking-[0.15em]">{message}</span>
    </div>
    <button onClick={onClose} className="hover:opacity-70 transition-opacity">
      <i className="fa-solid fa-xmark text-sm"></i>
    </button>
  </div>
);

const LabDetail: React.FC = () => {
  const { templateName } = useParams<{ templateName: string }>();
  const navigate = useNavigate();
  const { refreshUserData } = useAuth();

  const [lab, setLab] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [flag, setFlag] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    if (!templateName) {
      navigate('/labs', { replace: true });
      return;
    }
    fetchLabStatus();
  }, [templateName]);

  const fetchLabStatus = async () => {
    try {
      const data = await getLabByTemplate(templateName!);
      if (!data) {
        navigate('/labs', { replace: true });
        return;
      }
      setLab(data);
    } catch (err) {
      navigate('/labs', { replace: true });
    } finally {
      setLoading(false);
    }
  };

  const handleStart = async () => {
    if (!templateName) return;
    setLoading(true);
    setMessage(null);
    try {
      await startLab(templateName);
      const data = await getLabByTemplate(templateName);
      setLab(data);
      setMessage({ type: 'success', text: 'System initialized successfully.' });
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || "Failed to launch laboratory." });
    } finally {
      setLoading(false);
    }
  };

  const handleStop = async () => {
    if (!lab?.lab_id) return;
    setLoading(true);
    try {
      await stopLab(lab.lab_id);
      navigate('/labs', { replace: true });
    } catch (err: any) {
      setMessage({ type: 'error', text: 'Failed to close session: ' + err.message });
      setLoading(false);
    }
  };

  const handleSubmitFlag = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!flag || lab?.is_solved) return;

    setSubmitting(true);
    setMessage(null);
    try {
      const res = await submitFlag(templateName!, flag);
      if (res.status === 'success' || res.status === 'already_solved') {
        setMessage({ type: 'success', text: 'ACCESS GRANTED: Flag verified successfully.' });
        const updated = await getLabByTemplate(templateName!);
        setLab(updated);
        await refreshUserData();
      }
    } catch (e: any) {
      setMessage({ type: 'error', text: e.message || 'Invalid flag sequence.' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-white/5 border-t-cyber-primary rounded-full animate-spin"></div>
          <span className="text-[10px] font-black text-gray-500 tracking-[0.4em] uppercase">Synchronizing_Data</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-6 space-y-8 animate-in fade-in duration-700">
      
      {message && (
        <CyberAlert 
          message={message.text} 
          type={message.type} 
          onClose={() => setMessage(null)} 
        />
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
        <div>
          <button
            onClick={() => navigate('/labs')}
            className="group flex items-center gap-2 text-[9px] font-black text-gray-600 uppercase tracking-widest hover:text-cyber-primary transition-colors mb-4"
          >
            <i className="fa-solid fa-arrow-left-long transition-transform group-hover:-translate-x-1"></i>
            Return to Labs
          </button>
          <div className="flex items-center gap-3 mb-2">
            <span className={`w-2 h-2 rounded-full ${lab?.active ? 'bg-cyber-primary animate-pulse shadow-[0_0_8px_rgba(var(--cyber-primary-rgb),0.6)]' : 'bg-gray-600'}`}></span>
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
              {lab?.active ? 'Session_Active' : 'Status_Offline'}
            </span>
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight italic uppercase">{templateName}</h1>
        </div>

        {lab?.active && lab?.expires_at && (
          <div className="text-right bg-white/[0.02] border border-white/5 px-6 py-3 rounded-2xl">
            <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest mb-1">Session_Expiry</p>
            <div className="text-2xl font-mono font-black text-white italic">
              <Countdown expiresAt={lab.expires_at} />
            </div>
          </div>
        )}
      </div>

      {!lab?.active ? (
        <div className="bg-cyber-card border border-white/5 rounded-[2rem] p-16 text-center space-y-8 shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-20 h-20 bg-white/[0.02] border border-white/10 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6">
              <i className="fa-solid fa-power-off text-3xl text-gray-700"></i>
            </div>
            <div className="max-w-sm mx-auto space-y-3">
              <h2 className="text-xl font-bold text-white uppercase italic">System_Ready</h2>
              <p className="text-sm text-gray-500 leading-relaxed font-medium">
                Initialize the isolated environment to begin the security assessment for this module.
              </p>
            </div>
            <button
              onClick={handleStart}
              className="mt-8 px-14 py-4 bg-cyber-primary text-cyber-dark font-black rounded-xl hover:shadow-[0_0_30px_rgba(var(--cyber-primary-rgb),0.4)] transition-all uppercase tracking-[0.2em] text-[11px]"
            >
              Start Laboratory
            </button>
          </div>
          <i className="fa-solid fa-shield-halved absolute -bottom-10 -right-10 text-[200px] text-white/[0.01] pointer-events-none"></i>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in slide-in-from-bottom-4 duration-500">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-cyber-card border border-white/5 rounded-[2rem] p-8 space-y-6 shadow-xl">
              <h3 className="text-[10px] font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
                <i className="fa-solid fa-terminal text-cyber-primary"></i>
                Deployment_Endpoint
              </h3>
              <div className="flex items-center justify-between bg-black/40 p-5 rounded-2xl border border-white/5 font-mono text-sm">
                <span className="text-cyber-primary font-bold truncate mr-4">http://{lab.subdomain}</span>
                <a
                  href={`http://${lab.subdomain}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-2.5 bg-cyber-primary/10 hover:bg-cyber-primary hover:text-cyber-dark text-cyber-primary rounded-xl transition-all text-[10px] font-black uppercase tracking-widest whitespace-nowrap border border-cyber-primary/20"
                >
                  Access_Target
                </a>
              </div>
            </div>

            <div className="bg-cyber-card border border-white/5 rounded-[2rem] p-8 space-y-6 shadow-xl">
              <h3 className="text-[10px] font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
                <i className="fa-solid fa-flag text-cyber-secondary"></i>
                Objective_Verification
              </h3>

              {lab.is_solved ? (
                <div className="flex items-center gap-4 p-6 bg-green-500/5 border border-green-500/10 rounded-2xl text-green-400 font-black text-xs uppercase tracking-widest">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                    <i className="fa-solid fa-check-double text-sm"></i>
                  </div>
                  Assignment_Completed_Successfully
                </div>
              ) : (
                <form onSubmit={handleSubmitFlag} className="space-y-4">
                  <div className="flex gap-3">
                    <input
                      value={flag}
                      onChange={(e) => setFlag(e.target.value)}
                      className="flex-1 bg-black/40 border border-white/5 rounded-xl px-5 py-4 text-sm text-white focus:border-cyber-secondary/40 outline-none transition-all font-mono placeholder:text-gray-700"
                      placeholder="FLAG{hex_encoded_sequence}"
                    />
                    <button
                      type="submit"
                      disabled={submitting || !flag}
                      className="px-8 bg-cyber-secondary text-cyber-dark font-black rounded-xl hover:shadow-[0_0_20px_rgba(var(--cyber-secondary-rgb),0.3)] transition-all disabled:opacity-20 uppercase tracking-[0.2em] text-[10px]"
                    >
                      {submitting ? <i className="fa-solid fa-spinner fa-spin"></i> : 'Verify'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="bg-cyber-card border border-white/5 rounded-[2rem] p-8 shadow-xl">
              <h3 className="text-[9px] font-black text-gray-600 uppercase tracking-[0.2em] mb-6">Session_Control</h3>
              <button
                onClick={handleStop}
                className="w-full py-4 bg-red-500/5 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/10 rounded-xl transition-all text-[10px] font-black uppercase tracking-[0.2em]"
              >
                Terminate Session
              </button>
            </div>
            
            <div className="p-8 bg-white/[0.01] border border-white/5 rounded-[2rem]">
              <h3 className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4">Briefing</h3>
              <p className="text-[11px] text-gray-600 leading-relaxed italic font-medium">
                Upon session termination or timer expiry, all temporary cloud assets will be purged. Ensure flag submission before disconnection.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LabDetail;