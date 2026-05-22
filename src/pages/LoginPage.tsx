import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '@/src/hooks/useAuth';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, LogIn, UserPlus, Github, Chrome } from 'lucide-react';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { user, isAdmin, signInWithGoogle, signInWithEmail, signUpWithEmail } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    if (user) {
      navigate(isAdmin ? "/admin" : "/", { replace: true });
    }
  }, [user, isAdmin, navigate]);

  const from = (location.state as any)?.from?.pathname || (isAdmin ? "/admin" : "/");

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isLogin) {
        await signInWithEmail(email, password);
      } else {
        await signUpWithEmail(email, password);
      }
      navigate(from, { replace: true });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
      navigate(from, { replace: true });
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center px-4 bg-surface">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="glass-card p-10 rounded-[2.5rem] shadow-2xl border border-slate-200/50">
          <div className="flex justify-center mb-8">
            <div className="relative w-20 h-20 overflow-hidden rounded-2xl flex items-center justify-center bg-white shadow-xl border border-slate-100 transition-transform hover:scale-105">
              <svg viewBox="0 0 100 100" className="w-16 h-16">
                <path d="M20 80 L35 80 L50 40 L65 80 L80 80 L55 20 L45 20 Z" fill="#1E3A8A" />
                <circle cx="75" cy="25" r="12" fill="#EAB308" />
                <path d="M15 85 Q50 65 85 85" stroke="#22C55E" strokeWidth="6" fill="none" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black text-primary-blue uppercase tracking-tight mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-slate-500 font-medium">
              {isLogin ? 'Access your solar energy portal' : 'Join the Nexsun solar revolution'}
            </p>
          </div>

          <div className="flex gap-2 p-1.5 bg-slate-100 rounded-2xl mb-8">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 px-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${isLogin ? 'bg-white text-primary-blue shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Sign In
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 px-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${!isLogin ? 'bg-white text-primary-blue shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary-blue transition-colors" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary-blue/10 focus:border-primary-blue outline-none transition-all font-medium text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary-blue transition-colors" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary-blue/10 focus:border-primary-blue outline-none transition-all font-medium text-slate-800"
                />
              </div>
            </div>

            {error && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest text-center">{error}</p>}

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-primary-blue text-white py-4 rounded-xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-black transition-all shadow-lg hover:-translate-y-0.5 disabled:opacity-50"
            >
              {loading ? (
                'Processing...'
              ) : isLogin ? (
                <span className="flex items-center justify-center gap-2">Sign In <LogIn className="w-4 h-4" /></span>
              ) : (
                <span className="flex items-center justify-center gap-2">Create Account <UserPlus className="w-4 h-4" /></span>
              )}
            </button>
          </form>

          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-100"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase font-black text-slate-300">
              <span className="bg-white px-4 tracking-widest">Or Continue With</span>
            </div>
          </div>

          <button 
            onClick={handleGoogleSignIn}
            className="w-full border border-slate-200 text-slate-700 py-4 rounded-xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-slate-50 transition-all flex items-center justify-center gap-3"
          >
            <Chrome className="w-4 h-4 text-accent-green" />
            Google
          </button>
        </div>
      </motion.div>
    </div>
  );
}
