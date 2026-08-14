import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Compass, Mail, Lock, ArrowRight, ShieldCheck, UserCheck, Sparkles } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { setUserRole, navigateTo, showToast, userProfile } = useApp();

  const [email, setEmail] = useState('alex.rivera@university.edu');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);

  const handleStudentLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setUserRole('student');
    navigateTo('results');
    showToast(`Welcome back, ${userProfile.name}!`, 'success');
  };

  const handleAdminLogin = () => {
    setUserRole('admin');
    navigateTo('admin');
    showToast('Logged in to Admin Dataset Console', 'info');
  };

  return (
    <div className="max-w-md mx-auto my-12 bg-white p-8 rounded-3xl border border-slate-200/90 shadow-xl space-y-6 text-left">
      {/* Brand Header */}
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-slate-900 text-blue-400 flex items-center justify-center mx-auto shadow-md">
          <Compass className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold text-slate-950">Welcome Back</h2>
        <p className="text-xs text-slate-500">Sign in to your SkillPilot career intelligence workspace.</p>
      </div>

      {/* Preset Quick Switch Banner */}
      <div className="p-3 bg-sky-50/80 border border-sky-200 rounded-2xl space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-sky-900">
          <Sparkles className="w-3.5 h-3.5 text-sky-600" /> Demo Quick Sign-In Options:
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <button
            type="button"
            onClick={handleStudentLogin}
            className="p-2 bg-white hover:bg-slate-50 border border-sky-200 rounded-xl font-medium text-slate-800 flex items-center justify-center gap-1.5 shadow-2xs"
          >
            <UserCheck className="w-3.5 h-3.5 text-blue-600" /> Student Profile
          </button>
          <button
            type="button"
            onClick={handleAdminLogin}
            className="p-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium flex items-center justify-center gap-1.5 shadow-2xs"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Admin Console
          </button>
        </div>
      </div>

      {/* Standard Form */}
      <form onSubmit={handleStudentLogin} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-600">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={e => setRememberMe(e.target.checked)}
              className="rounded-md text-blue-600 focus:ring-blue-500 border-slate-300"
            />
            <span>Remember workspace</span>
          </label>
          <span className="text-blue-600 hover:underline cursor-pointer">Forgot password?</span>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
        >
          <span>Sign In as Student</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      <div className="pt-2 text-center text-xs text-slate-500 border-t border-slate-100">
        Don't have an account?{' '}
        <button
          onClick={() => navigateTo('register')}
          className="font-bold text-blue-600 hover:underline"
        >
          Create student account
        </button>
      </div>
    </div>
  );
};
