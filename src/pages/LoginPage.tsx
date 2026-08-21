import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Compass, Mail, Lock, ArrowRight, ShieldCheck, UserCheck, Sparkles } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { setUserRole, navigateTo, showToast } = useApp();

  const [email, setEmail] = useState('alex.rivera@university.edu');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);

  // Spring Boot Authentication API Call
  const handleAuth = async (loginEmail: string, loginPass: string) => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPass })
      });

      const data = await response.json();

      if (!response.ok) {
        showToast(data.message || 'Invalid email or password', 'error');
        setLoading(false);
        return;
      }

      // Role සහ User details localStorage හි තැන්පත් කිරීම
      localStorage.setItem('userRole', data.user.role);
      localStorage.setItem('userName', data.user.name);
      setUserRole(data.user.role);

      // Role එක අනුව Navigate කිරීම (Admin -> admin dashboard, Student -> landing page)
      if (data.user.role.toLowerCase() === 'admin') {
        navigateTo('admin');
        showToast('Logged in to Admin Console', 'info');
      } else {
        navigateTo('landing'); // Student හට landing page එකට access ලබාදීම
        showToast(`Welcome back, ${data.user.name}!`, 'success');
      }
    } catch (error) {
      showToast('Cannot connect to Spring Boot backend. Ensure port 5000 is running.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAuth(email, password);
  };

  return (
    <div className="max-w-md mx-auto my-12 bg-white p-8 rounded-3xl border border-slate-200/90 shadow-xl space-y-6 text-left">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-slate-900 text-blue-400 flex items-center justify-center mx-auto shadow-md">
          <Compass className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold text-slate-950">Welcome Back</h2>
        <p className="text-xs text-slate-500">Sign in to your SkillPilot career intelligence workspace.</p>
      </div>

      {/* Quick Switch Buttons */}
      <div className="p-3 bg-sky-50/80 border border-sky-200 rounded-2xl space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-sky-900">
          <Sparkles className="w-3.5 h-3.5 text-sky-600" /> Demo Quick Sign-In Options:
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <button
            type="button"
            disabled={loading}
            onClick={() => handleAuth('alex.rivera@university.edu', 'password123')}
            className="p-2 bg-white hover:bg-slate-50 border border-sky-200 rounded-xl font-medium text-slate-800 flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
          >
            <UserCheck className="w-3.5 h-3.5 text-blue-600" /> Student Profile
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => handleAuth('admin@skillpilot.com', 'password123')}
            className="p-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Admin Console
          </button>
        </div>
      </div>

      {/* Login Form */}
      <form onSubmit={handleFormSubmit} className="space-y-4">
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
          disabled={loading}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      <div className="pt-2 text-center text-xs text-slate-500 border-t border-slate-100">
        Don't have an account?{' '}
        <button
          onClick={() => navigateTo('register')}
          className="font-bold text-blue-600 hover:underline cursor-pointer"
        >
          Create student account
        </button>
      </div>
    </div>
  );
};