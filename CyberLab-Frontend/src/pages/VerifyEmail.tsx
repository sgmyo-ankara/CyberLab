import { auth } from '../services/firebase';
import { sendEmailVerification } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const VerifyEmail = () => {
  const user = auth.currentUser;
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const resend = async () => {
    if (!user) return;
    setLoading(true);
    await sendEmailVerification(user);
    setMessage('Verification email sent again.');
    setLoading(false);
  };

  const checkVerified = async () => {
    if (!user) return;
    setLoading(true);
    await user.reload();

    if (user.emailVerified) {
      navigate('/login');
    } else {
      setMessage('Email not verified yet.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cyber-dark text-white">
      <div className="bg-cyber-card p-8 rounded-xl border border-white/10 w-full max-w-md text-center space-y-6">
        <h1 className="text-2xl font-bold text-cyber-primary">
          Verify your email
        </h1>

        <p className="text-gray-400 text-sm">
          We sent a verification link to your email.  
          Please verify your email to continue.
        </p>

        {message && (
          <div className="text-xs text-yellow-400 bg-yellow-500/10 border border-yellow-500/20 px-3 py-2 rounded-lg">
            {message}
          </div>
        )}

        <button
          onClick={checkVerified}
          disabled={loading}
          className="w-full py-3 rounded-xl bg-cyber-primary text-black font-bold disabled:opacity-50"
        >
          I verified my email
        </button>

        <button
          onClick={resend}
          disabled={loading}
          className="w-full py-2 text-xs text-gray-400 hover:text-cyber-primary"
        >
          Resend verification email
        </button>
      </div>
    </div>
  );
};

export default VerifyEmail;
