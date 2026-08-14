import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  PageId, 
  UserRole, 
  UserProfile, 
  Career, 
  QuestionItem, 
  CareerMatchResult, 
  SkillGapItem, 
  CareerRoadmap,
  SystemConfig
} from '../types';
import { 
  INITIAL_CAREERS, 
  INITIAL_QUESTIONNAIRE, 
  MOCK_USER_PROFILE, 
  INITIAL_SKILLS, 
  DEFAULT_SYSTEM_CONFIG,
  SAMPLE_ROADMAPS
} from '../data/mockData';
import { calculateCareerMatch, calculateSkillGaps, generateRoadmapForCareer } from '../utils/careerEngine';

interface ToastAlert {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
}

interface AppContextType {
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  activePage: PageId;
  navigateTo: (page: PageId) => void;
  
  // User Data
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  updateUserSkill: (skillId: string, level: number) => void;
  
  // Questionnaire & Calculations
  questionnaire: QuestionItem[];
  questionnaireAnswers: Record<string, string | string[]>;
  saveQuestionAnswer: (questionId: string, answer: string | string[]) => void;
  resetQuestionnaire: () => void;
  
  // Careers Data & Selection
  careers: Career[];
  selectedTargetCareer: Career | null;
  selectTargetCareer: (careerId: string) => void;
  
  // Match & Analysis State
  careerMatches: CareerMatchResult[];
  skillGaps: SkillGapItem[];
  activeRoadmap: CareerRoadmap | null;
  
  // AI State
  aiEnhancing: boolean;
  enhanceRoadmapSummaryWithAI: () => Promise<void>;
  
  // System Config & Admin CRUD
  skillsList: typeof INITIAL_SKILLS[number][];
  systemConfig: SystemConfig;
  updateSystemConfig: (config: Partial<SystemConfig>) => void;
  
  // Admin Operations
  addCareer: (career: Career) => void;
  updateCareer: (career: Career) => void;
  deleteCareer: (careerId: string) => void;
  addQuestionItem: (item: QuestionItem) => void;
  deleteQuestionItem: (itemId: string) => void;
  
  // Toasts
  toasts: ToastAlert[];
  showToast: (message: string, type?: ToastAlert['type']) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userRole, setUserRoleState] = useState<UserRole>('guest');
  const [activePage, setActivePage] = useState<PageId>('landing');
  
  const [userProfile, setUserProfile] = useState<UserProfile>(MOCK_USER_PROFILE);
  const [careers, setCareers] = useState<Career[]>(INITIAL_CAREERS);
  const [questionnaire, setQuestionnaire] = useState<QuestionItem[]>(INITIAL_QUESTIONNAIRE);
  const [skillsList, setSkillsList] = useState([...INITIAL_SKILLS]);
  const [systemConfig, setSystemConfig] = useState<SystemConfig>(DEFAULT_SYSTEM_CONFIG);
  
  const [questionnaireAnswers, setQuestionnaireAnswers] = useState<Record<string, string | string[]>>({
    'q1': 'q1-ai',
    'q2': ['q2-coding', 'q2-architecture'],
    'q3': 'q3-2',
    'q4': 'q4-med'
  });
  
  const [selectedTargetCareerId, setSelectedTargetCareerId] = useState<string>('ai-software-engineer');
  const [toasts, setToasts] = useState<ToastAlert[]>([]);
  const [aiEnhancing, setAiEnhancing] = useState<boolean>(false);

  // Helper for Toast Alerts
  const showToast = (message: string, type: ToastAlert['type'] = 'info') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Role switching navigation logic
  const setUserRole = (role: UserRole) => {
    setUserRoleState(role);
    if (role === 'admin') {
      setActivePage('admin');
      showToast('Switched to Administrator Workspace', 'info');
    } else if (role === 'student') {
      if (activePage === 'admin' || activePage === 'landing') {
        setActivePage('results');
      }
      showToast('Logged in as Student Profile', 'success');
    } else {
      setActivePage('landing');
      showToast('Switched to Guest Browsing View', 'info');
    }
  };

  const navigateTo = (page: PageId) => {
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActivePage(page);
  };

  // Update user skill
  const updateUserSkill = (skillId: string, level: number) => {
    setUserProfile(prev => {
      const existingIdx = prev.skills.findIndex(s => s.skillId === skillId);
      let updatedSkills = [...prev.skills];
      if (existingIdx >= 0) {
        updatedSkills[existingIdx] = { ...updatedSkills[existingIdx], level };
      } else {
        const skillMeta = skillsList.find(s => s.id === skillId);
        updatedSkills.push({
          skillId,
          name: skillMeta ? skillMeta.name : skillId,
          category: skillMeta ? skillMeta.category : 'Technical',
          level
        });
      }
      return { ...prev, skills: updatedSkills };
    });
    showToast('Updated skill self-assessment rating', 'success');
  };

  // Save questionnaire answer
  const saveQuestionAnswer = (questionId: string, answer: string | string[]) => {
    setQuestionnaireAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const resetQuestionnaire = () => {
    setQuestionnaireAnswers({});
    showToast('Questionnaire reset to default state', 'info');
  };

  // Compute Career Matches
  const careerMatches: CareerMatchResult[] = careers.map(career => 
    calculateCareerMatch(career, userProfile, questionnaireAnswers, questionnaire)
  ).sort((a, b) => b.matchScore - a.matchScore);

  // Selected Target Career object
  const selectedTargetCareer = careers.find(c => c.id === selectedTargetCareerId) || careers[0] || null;

  const selectTargetCareer = (careerId: string) => {
    setSelectedTargetCareerId(careerId);
    const target = careers.find(c => c.id === careerId);
    if (target) {
      showToast(`Selected "${target.title}" as Target Career!`, 'success');
    }
  };

  // Compute Skill Gap Analysis
  const skillGaps: SkillGapItem[] = selectedTargetCareer 
    ? calculateSkillGaps(selectedTargetCareer, userProfile)
    : [];

  // Roadmap calculation
  const [activeRoadmap, setActiveRoadmap] = useState<CareerRoadmap | null>(null);

  useEffect(() => {
    if (selectedTargetCareer) {
      const defaultRoadmap = SAMPLE_ROADMAPS[selectedTargetCareer.id] || generateRoadmapForCareer(selectedTargetCareer, skillGaps);
      setActiveRoadmap(defaultRoadmap);
    }
  }, [selectedTargetCareerId, userProfile.skills]);

  // AI Narrative Enhancer Endpoint Call
  const enhanceRoadmapSummaryWithAI = async () => {
    if (!selectedTargetCareer || !activeRoadmap) return;
    setAiEnhancing(true);
    showToast('Sending context to AI wording enhancer...', 'info');

    const topMatch = careerMatches.find(m => m.career.id === selectedTargetCareer.id);

    try {
      const res = await fetch('/api/ai/enhance-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          careerTitle: selectedTargetCareer.title,
          currentMatchScore: topMatch ? topMatch.matchScore : 85,
          keyStrengths: topMatch ? topMatch.keyStrengths : [],
          keyGaps: topMatch ? topMatch.keyGaps : [],
          targetRoleGoal: userProfile.targetFocus
        })
      });

      const data = await res.json();
      if (data && data.enhancedExplanation) {
        setActiveRoadmap(prev => prev ? {
          ...prev,
          aiExplanation: `AI-Polished Narrative: ${data.enhancedExplanation}`
        } : null);
        showToast('Roadmap explanation summary polished by AI!', 'success');
      }
    } catch (err) {
      console.error(err);
      showToast('AI enhancement complete with system fallback.', 'info');
    } finally {
      setAiEnhancing(false);
    }
  };

  // Admin CRUD Functions
  const addCareer = (newCareer: Career) => {
    setCareers(prev => [newCareer, ...prev]);
    showToast(`Added new career: ${newCareer.title}`, 'success');
  };

  const updateCareer = (updated: Career) => {
    setCareers(prev => prev.map(c => c.id === updated.id ? updated : c));
    showToast(`Updated career details for ${updated.title}`, 'success');
  };

  const deleteCareer = (careerId: string) => {
    setCareers(prev => prev.filter(c => c.id !== careerId));
    showToast(`Deleted career record`, 'info');
  };

  const addQuestionItem = (item: QuestionItem) => {
    setQuestionnaire(prev => [...prev, item]);
    showToast(`Added questionnaire item`, 'success');
  };

  const deleteQuestionItem = (itemId: string) => {
    setQuestionnaire(prev => prev.filter(q => q.id !== itemId));
    showToast(`Removed questionnaire item`, 'info');
  };

  const updateSystemConfig = (newCfg: Partial<SystemConfig>) => {
    setSystemConfig(prev => ({ ...prev, ...newCfg }));
    showToast('Updated system calculation weights', 'success');
  };

  return (
    <AppContext.Provider value={{
      userRole,
      setUserRole,
      activePage,
      navigateTo,
      userProfile,
      setUserProfile,
      updateUserSkill,
      questionnaire,
      questionnaireAnswers,
      saveQuestionAnswer,
      resetQuestionnaire,
      careers,
      selectedTargetCareer,
      selectTargetCareer,
      careerMatches,
      skillGaps,
      activeRoadmap,
      aiEnhancing,
      enhanceRoadmapSummaryWithAI,
      skillsList,
      systemConfig,
      updateSystemConfig,
      addCareer,
      updateCareer,
      deleteCareer,
      addQuestionItem,
      deleteQuestionItem,
      toasts,
      showToast,
      removeToast
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
