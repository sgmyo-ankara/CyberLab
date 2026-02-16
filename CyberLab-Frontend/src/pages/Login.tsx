import React, { useState, useRef } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebase';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import { Turnstile, TurnstileInstance } from '@marsidev/react-turnstile';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  
  const navigate = useNavigate();
  const turnstileRef = useRef<TurnstileInstance>(null);

  const SITE_KEY = import.meta.env.VITE_CF_TURNSTILE_SITE_KEY;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!turnstileToken) {
      setError('Lütfen güvenlik doğrulamasını tamamlayın.');
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      
      localStorage.setItem('cf_turnstile_token', turnstileToken);
      navigate('/dashboard');
    } catch (err: any) {
      setError('Giriş başarısız. Bilgilerinizi kontrol edin.');
            setTurnstileToken(null);
      turnstileRef.current?.reset(); 
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-cyber-dark py-12 px-4 relative overflow-hidden">
        
        <Link 
          to="/" 
          className="absolute top-8 left-8 flex items-center gap-2 text-gray-500 hover:text-cyber-primary transition-colors font-mono text-xs uppercase tracking-widest z-20"
        >
          <i className="fa-solid fa-arrow-left"></i> Home
        </Link>

        <div className="max-w-md w-full space-y-6 bg-cyber-card p-8 rounded-xl border border-cyber-border shadow-2xl z-10">
          
          <div className="flex items-center gap-4 mb-2">
            <img src="/logo.png" alt="Logo" className="h-14 w-auto" />
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">
                Login to <span className="text-cyber-primary">CyberLab</span>
              </h1>
              <p className="text-xs text-cyber-muted uppercase tracking-wider font-mono text-[10px]">
                Secure Authentication
              </p>
            </div>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold text-gray-500 mb-1.5 ml-1 font-mono uppercase">Email</label>
                <input
                  type="email"
                  required
                  className="block w-full px-4 py-3 bg-cyber-dark/50 border border-cyber-border rounded-lg text-white text-sm focus:outline-none focus:border-cyber-primary transition-all"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-500 mb-1.5 ml-1 font-mono uppercase">Password</label>
                <input
                  type="password"
                  required
                  className="block w-full px-4 py-3 bg-cyber-dark/50 border border-cyber-border rounded-lg text-white text-sm focus:outline-none focus:border-cyber-primary transition-all"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-center scale-90">
              <Turnstile
                ref={turnstileRef}
                siteKey={SITE_KEY}
                theme="dark"
                onSuccess={(token) => setTurnstileToken(token)}
                onExpire={() => setTurnstileToken(null)}
              />
            </div>

            {error && (
              <div className="text-[11px] font-mono text-center text-red-500 bg-red-500/5 border border-red-500/20 py-2 rounded uppercase animate-pulse">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-lg bg-cyber-primary text-black font-bold text-xs uppercase tracking-widest hover:bg-cyan-400 transition-all disabled:opacity-50 shadow-[0_4px_14px_0_rgba(6,182,212,0.3)]"
            >
              {loading ? "Processing..." : "Sign In"}
            </button>
          </form>

          <div className="pt-4 border-t border-cyber-border/50 flex items-center justify-center gap-4 text-[11px] font-bold">
            <Link to="/signup" className="text-cyber-primary hover:text-white transition-colors uppercase">
              [ Register Account ]
            </Link>
            <span className="text-gray-700">|</span>
            <a href="#" className="text-gray-500 hover:text-cyber-primary transition-colors uppercase">
              [ Forgot Password? ]
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;