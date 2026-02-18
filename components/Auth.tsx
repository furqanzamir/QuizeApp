
import React, { useState } from 'react';
import { storageService } from '../services/storageService';
import { Button } from './Button';
import { User } from '../types';

interface AuthProps {
  onAuthSuccess: (user: User) => void;
}

export const Auth: React.FC<AuthProps> = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    fullName: '',
    email: '',
    mobile: '',
    designation: ''
  });
  const [error, setError] = useState('');
  const [signupSuccess, setSignupSuccess] = useState<User | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      if (!formData.username.trim()) {
        setError('Please enter your username');
        return;
      }
      
      const user = storageService.login(formData.username, formData.password);
      if (user) {
        onAuthSuccess(user);
      } else {
        setError(formData.username.toLowerCase() === 'admin' 
          ? 'Invalid administrator credentials.' 
          : 'User not found. Check your generated username.');
      }
    } else {
      const { fullName, email, mobile, designation } = formData;
      if (!fullName || !email || !mobile || !designation) {
        setError('All fields are required for registration.');
        return;
      }
      
      const user = storageService.signup({ fullName, email, mobile, designation });
      if (user) {
        setSignupSuccess(user);
      } else {
        setError('Email already exists. Please login.');
      }
    }
  };

  if (signupSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
        <div className="max-w-md w-full glass-panel p-8 rounded-3xl border border-emerald-500/30 shadow-2xl text-center animate-in zoom-in-95 duration-300">
          <div className="w-20 h-20 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20">
            <i className="fas fa-check text-3xl text-white"></i>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Registration Complete!</h2>
          <p className="text-slate-400 mb-8">Your account has been created. Use the username below to login in the future.</p>
          
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-700 mb-8 select-all cursor-pointer group">
            <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Your Login Username</p>
            <p className="text-2xl font-mono font-bold text-blue-400 group-hover:text-blue-300">{signupSuccess.username}</p>
          </div>

          <Button fullWidth onClick={() => onAuthSuccess(signupSuccess)} size="lg">
            Enter Dashboard <i className="fas fa-arrow-right ml-2"></i>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
      <div className={`w-full ${isLogin ? 'max-w-md' : 'max-w-xl'} glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl animate-in zoom-in-95 duration-300 transition-all`}>
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/20">
            <i className="fas fa-terminal text-2xl text-white"></i>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {isLogin ? 'Welcome Back' : 'Create Profile'}
          </h1>
          <p className="text-slate-400 text-sm">
            {isLogin ? 'Login to continue your session' : 'Sign up for personalized technical assessment'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isLogin ? (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-600"
                  placeholder="Generated username or 'admin'"
                />
              </div>
              {formData.username.toLowerCase() === 'admin' && (
                <div className="animate-in slide-in-from-top-2 duration-300">
                  <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">Admin Password</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-600"
                    placeholder="Enter security key"
                  />
                </div>
              )}
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">Email ID</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">Mobile Number</label>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="+1 234 567 890"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">Designation / Role</label>
                <input
                  type="text"
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="Senior Frontend Engineer"
                />
              </div>
            </div>
          )}

          {error && <p className="text-red-400 text-sm bg-red-400/10 p-3 rounded-lg border border-red-400/20">{error}</p>}

          <Button type="submit" fullWidth size="lg">
            {isLogin ? 'Login to Dashboard' : 'Generate Identity & Sign Up'}
          </Button>

          <div className="text-center pt-4">
            <button
              type="button"
              onClick={() => { setIsLogin(!isLogin); setError(''); setFormData(p => ({ ...p, username: '', password: '' })); }}
              className="text-slate-400 hover:text-white text-sm transition-colors"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
