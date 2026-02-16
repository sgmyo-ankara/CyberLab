import React, { useState, useRef } from 'react';
import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import { auth } from '../services/firebase';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import { Turnstile, TurnstileInstance } from '@marsidev/react-turnstile';

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const turnstileRef = useRef<TurnstileInstance>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const SITE_KEY = import.meta.env.VITE_CF_TURNSTILE_SITE_KEY;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!turnstileToken) {
      setError('Lütfen güvenliği onaylayın.');
      return;
    }

    setLoading(true);

    try {
      localStorage.setItem('cf_turnstile_token', turnstileToken);

      const cred = await createUserWithEmailAndPassword(auth, email, password);
      
      await sendEmailVerification(cred.user, {
        url: window.location.origin + '/verify-email',
        handleCodeInApp: true,
      });
      
      navigate('/verify-email');
    } catch (err: any) {
      console.error(err);
      setTurnstileToken(null);
      turnstileRef.current?.reset(); 

      // Firebase hata mesajlarını daha kullanıcı dostu yapalım
      let friendlyMessage = 'Kayıt başarısız. Lütfen tekrar deneyin.';
      if (err.code === 'auth/email-already-in-use') friendlyMessage = 'Bu e-posta adresi zaten kullanımda.';
      if (err.code === 'auth/weak-password') friendlyMessage = 'Şifre çok zayıf.';
      
      setError(friendlyMessage);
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
          <i className="fa-solid fa-arrow-left"></i>
          Home
        </Link>

        <div className="max-w-md w-full space-y-6 bg-cyber-card p-8 rounded-xl border border-cyber-border shadow-2xl z-10">

          <div className="flex items-center gap-4 mb-2">
            <Link to="/">
              <img src="/logo.png" alt="Logo" className="h-14 w-auto" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">
                Join <span className="text-cyber-primary">CyberLab</span>
              </h1>
              <p className="text-xs text-cyber-muted uppercase tracking-wider font-mono">
                Create New Account
              </p>
            </div>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold text-gray-500 mb-1.5 ml-1 font-mono uppercase">Email Address</label>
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
                <label className="block text-[11px] font-semibold text-gray-400 mb-1.5 ml-1 font-mono uppercase">Password</label>
                <input
                  type="password"
                  required
                  minLength={8}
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
                onError={() => setError('Güvenlik doğrulaması başarısız.')}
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
              {loading ? "Processing..." : "Create Account"}
            </button>
          </form>

          {/* FOOTER LINK */}
          <div className="pt-4 border-t border-cyber-border/50 flex items-center justify-center gap-4 text-[11px]">
            <span className="text-gray-500 uppercase">Already Registered?</span>
            <Link to="/login" className="text-cyber-primary hover:text-white transition-colors uppercase font-bold">
              [ Sign In ]
            </Link>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
};

export default Signup;