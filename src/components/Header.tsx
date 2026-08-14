import React from 'react';
import { useApp } from '../context/AppContext';
import { PageId, UserRole } from '../types';
import { 
  Compass, 
  User, 
  HelpCircle, 
  BarChart2, 
  Target, 
  GitCommit, 
  Map, 
  ShieldCheck, 
  Sparkles,
  LogOut,
  ChevronRight,
  Sliders
} from 'lucide-react';

export const Header: React.FC = () => {
  const { userRole, setUserRole, activePage, navigateTo, userProfile, selectedTargetCareer } = useApp();

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setUserRole(e.target.value as UserRole);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top Banner / Role Switcher Strip */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 sm:px-8 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 bg-blue-500/20 text-blue-300 border border-blue-400/30 text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full">
            <Sparkles className="w-3 h-3 text-blue-400" /> System Active
          </span>
          <span className="hidden sm:inline text-slate-400">
            SkillPilot Career Discovery & Roadmap Intelligence Engine
          </span>
        </div>

        {/* Demo Role Switcher */}
        <div className="flex items-center gap-2">
          <label htmlFor="role-select" className="text-slate-400 font-medium text-[11px]">Demo Role:</label>
          <select
            id="role-select"
            value={userRole}
            onChange={handleRoleChange}
            className="bg-slate-800 border border-slate-700 text-white text-xs font-medium rounded-md px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer"
          >
            <option value="guest">Guest User (Public View)</option>
            <option value="student">Student / Student Profile ({userProfile.name})</option>
            <option value="admin">Administrator (Dataset & Weights)</option>
          </select>
        </div>
      </div>

      {/* Main Header Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div 
          onClick={() => navigateTo(userRole === 'admin' ? 'admin' : 'landing')}
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-slate-900 text-blue-400 flex items-center justify-center shadow-md border border-slate-800 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <Compass className="w-5 h-5 transition-transform group-hover:rotate-45" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-slate-900 tracking-tight">Skill<span className="text-blue-600">Pilot</span></span>
              <span className="text-[10px] font-semibold bg-sky-100 text-sky-800 px-1.5 py-0.5 rounded-md uppercase">v2.4</span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium -mt-0.5 hidden sm:block">Career Intelligence Platform</p>
          </div>
        </div>

        {/* Navigation Bar Links */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
          {userRole === 'guest' && (
            <>
              <button
                onClick={() => navigateTo('landing')}
                className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                  activePage === 'landing' ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => navigateTo('questionnaire')}
                className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                  activePage === 'questionnaire' ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <HelpCircle className="w-4 h-4" /> Career Discovery
              </button>
              <button
                onClick={() => navigateTo('results')}
                className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                  activePage === 'results' ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <BarChart2 className="w-4 h-4" /> Career Matches
              </button>
            </>
          )}

          {userRole === 'student' && (
            <div className="flex items-center bg-slate-100/80 p-1 rounded-xl border border-slate-200 text-xs">
              <button
                onClick={() => navigateTo('profile')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  activePage === 'profile' ? 'bg-white text-blue-700 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <User className="w-3.5 h-3.5" /> 1. Profile
              </button>

              <ChevronRight className="w-3 h-3 text-slate-400" />

              <button
                onClick={() => navigateTo('questionnaire')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  activePage === 'questionnaire' ? 'bg-white text-blue-700 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" /> 2. Assessment
              </button>

              <ChevronRight className="w-3 h-3 text-slate-400" />

              <button
                onClick={() => navigateTo('results')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  activePage === 'results' ? 'bg-white text-blue-700 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BarChart2 className="w-3.5 h-3.5" /> 3. Matches
              </button>

              <ChevronRight className="w-3 h-3 text-slate-400" />

              <button
                onClick={() => navigateTo('target-selection')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  activePage === 'target-selection' ? 'bg-white text-blue-700 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Target className="w-3.5 h-3.5" /> 4. Target
              </button>

              <ChevronRight className="w-3 h-3 text-slate-400" />

              <button
                onClick={() => navigateTo('skill-gap')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  activePage === 'skill-gap' ? 'bg-white text-blue-700 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <GitCommit className="w-3.5 h-3.5" /> 5. Gap Analysis
              </button>

              <ChevronRight className="w-3 h-3 text-slate-400" />

              <button
                onClick={() => navigateTo('roadmap')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  activePage === 'roadmap' ? 'bg-white text-blue-700 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Map className="w-3.5 h-3.5" /> 6. Roadmap
              </button>
            </div>
          )}

          {userRole === 'admin' && (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 font-medium text-xs">
                <ShieldCheck className="w-4 h-4 text-amber-600" /> Admin Dataset Console
              </span>
            </div>
          )}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {userRole === 'guest' ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigateTo('login')}
                className="px-3.5 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => navigateTo('register')}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors"
              >
                Get Started
              </button>
            </div>
          ) : userRole === 'student' ? (
            <div className="flex items-center gap-2">
              <div 
                onClick={() => navigateTo('profile')}
                className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl cursor-pointer transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                  {userProfile.name.charAt(0)}
                </div>
                <div className="text-left leading-tight">
                  <p className="text-xs font-bold text-slate-800">{userProfile.name}</p>
                  <p className="text-[10px] text-slate-500 truncate max-w-[120px]">{userProfile.title}</p>
                </div>
              </div>

              <button
                onClick={() => setUserRole('guest')}
                title="Switch back to Guest Mode"
                className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigateTo('admin')}
                className="px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center gap-1.5 border border-slate-200"
              >
                <Sliders className="w-3.5 h-3.5" /> Dashboard
              </button>
              <button
                onClick={() => setUserRole('student')}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl"
              >
                View Student Experience
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Step Strip for Student View */}
      {userRole === 'student' && (
        <div className="lg:hidden bg-slate-50 border-t border-slate-200 px-4 py-2 overflow-x-auto flex items-center gap-2 text-xs">
          <button
            onClick={() => navigateTo('profile')}
            className={`px-2.5 py-1 rounded-md shrink-0 ${activePage === 'profile' ? 'bg-blue-600 text-white font-medium' : 'text-slate-600 bg-white border border-slate-200'}`}
          >
            1. Profile
          </button>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <button
            onClick={() => navigateTo('questionnaire')}
            className={`px-2.5 py-1 rounded-md shrink-0 ${activePage === 'questionnaire' ? 'bg-blue-600 text-white font-medium' : 'text-slate-600 bg-white border border-slate-200'}`}
          >
            2. Assessment
          </button>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <button
            onClick={() => navigateTo('results')}
            className={`px-2.5 py-1 rounded-md shrink-0 ${activePage === 'results' ? 'bg-blue-600 text-white font-medium' : 'text-slate-600 bg-white border border-slate-200'}`}
          >
            3. Matches
          </button>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <button
            onClick={() => navigateTo('target-selection')}
            className={`px-2.5 py-1 rounded-md shrink-0 ${activePage === 'target-selection' ? 'bg-blue-600 text-white font-medium' : 'text-slate-600 bg-white border border-slate-200'}`}
          >
            4. Target
          </button>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <button
            onClick={() => navigateTo('skill-gap')}
            className={`px-2.5 py-1 rounded-md shrink-0 ${activePage === 'skill-gap' ? 'bg-blue-600 text-white font-medium' : 'text-slate-600 bg-white border border-slate-200'}`}
          >
            5. Gap Analysis
          </button>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <button
            onClick={() => navigateTo('roadmap')}
            className={`px-2.5 py-1 rounded-md shrink-0 ${activePage === 'roadmap' ? 'bg-blue-600 text-white font-medium' : 'text-slate-600 bg-white border border-slate-200'}`}
          >
            6. Roadmap
          </button>
        </div>
      )}
    </header>
  );
};
