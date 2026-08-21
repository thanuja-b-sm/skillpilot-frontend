/**
 * SkillPilot – AI-Powered Career Intelligence & Roadmap Platform
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/ToastContainer';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

// Page Components
import { LandingPage } from './pages/LandingPage';
import { RegistrationPage } from './pages/RegistrationPage';
import { LoginPage } from './pages/LoginPage';
import { ProfilePage } from './pages/ProfilePage';
import { QuestionnairePage } from './pages/QuestionnairePage';
import { CareerResultsPage } from './pages/CareerResultsPage';
import { TargetCareerSelectionPage } from './pages/TargetCareerSelectionPage';
import { SkillGapAnalysisPage } from './pages/SkillGapAnalysisPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

const MainContent: React.FC = () => {
  const { activePage, userRole, navigateTo } = useApp();

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {activePage === 'landing' && <LandingPage />}
      {activePage === 'register' && <RegistrationPage />}
      {activePage === 'login' && <LoginPage />}
      {activePage === 'profile' && <ProfilePage />}
      {activePage === 'questionnaire' && <QuestionnairePage />}
      {activePage === 'results' && <CareerResultsPage />}
      {activePage === 'target-selection' && <TargetCareerSelectionPage />}
      {activePage === 'skill-gap' && <SkillGapAnalysisPage />}
      {activePage === 'roadmap' && <RoadmapPage />}

      {/* Admin Dashboard Protected Route */}
      {activePage === 'admin' && (
        userRole === 'admin' ? (
          <AdminDashboardPage />
        ) : (
          <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-3xl border border-red-100 shadow-xl text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Access Denied</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              This area is strictly restricted to platform administrators. Your current account role (<span className="font-semibold text-slate-800">{userRole || 'Guest'}</span>) does not have permission to view the Dataset Console.
            </p>
            <button
              onClick={() => navigateTo('landing')}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Safe Area</span>
            </button>
          </div>
        )
      )}
    </main>
  );
};

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
        <Header />
        <MainContent />
        <Footer />
        <ToastContainer />
      </div>
    </AppProvider>
  );
}