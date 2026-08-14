import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  GitCommit, 
  CheckCircle2, 
  AlertOctagon, 
  AlertTriangle, 
  Info, 
  ArrowRight, 
  ShieldCheck, 
  Map, 
  Award,
  Sparkles
} from 'lucide-react';

export const SkillGapAnalysisPage: React.FC = () => {
  const { selectedTargetCareer, skillGaps, navigateTo, userProfile } = useApp();

  if (!selectedTargetCareer) {
    return (
      <div className="max-w-2xl mx-auto my-12 p-8 bg-white rounded-3xl border border-slate-200 text-center space-y-4">
        <GitCommit className="w-12 h-12 text-slate-400 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900">No Target Career Selected</h2>
        <p className="text-xs text-slate-500">Please choose a target career track first to perform a gap analysis.</p>
        <button
          onClick={() => navigateTo('results')}
          className="px-5 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl"
        >
          View Ranked Career Matches
        </button>
      </div>
    );
  }

  // Group gaps by severity
  const criticalGaps = skillGaps.filter(g => g.severity === 'critical');
  const highGaps = skillGaps.filter(g => g.severity === 'high');
  const mediumGaps = skillGaps.filter(g => g.severity === 'medium');
  const satisfiedSkills = skillGaps.filter(g => g.gapAmount === 0);

  const totalRequired = skillGaps.length;
  const totalSatisfied = satisfiedSkills.length;
  const readinessRatio = Math.round((totalSatisfied / (totalRequired || 1)) * 100);

  return (
    <div className="max-w-6xl mx-auto space-y-8 text-left pb-16">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-md space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-100">
                Analytical Diagnostic
              </span>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Deterministic Gap Matrix
              </span>
            </div>
            <h1 className="text-2xl font-bold text-slate-950 mt-1">Skill Gap Analysis: {selectedTargetCareer.title}</h1>
            <p className="text-xs text-slate-500 font-medium">
              Direct comparison between {userProfile.name}'s current skill ratings and target requirements.
            </p>
          </div>

          <button
            onClick={() => navigateTo('roadmap')}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2 shrink-0"
          >
            <Map className="w-4 h-4" />
            <span>Generate Milestone Roadmap</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Readiness Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Overall Readiness</span>
            <p className="text-2xl font-black text-blue-400">{readinessRatio}%</p>
            <p className="text-[10px] text-slate-400">{totalSatisfied} of {totalRequired} skills satisfied</p>
          </div>

          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-950 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-red-700">Critical Gaps (Lvl ≥3)</span>
            <p className="text-2xl font-black text-red-600">{criticalGaps.length}</p>
            <p className="text-[10px] text-red-700 font-medium">Requires priority action</p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">High/Medium Gaps</span>
            <p className="text-2xl font-black text-amber-600">{highGaps.length + mediumGaps.length}</p>
            <p className="text-[10px] text-amber-700 font-medium">Moderate acceleration needed</p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Satisfied Skills</span>
            <p className="text-2xl font-black text-emerald-600">{satisfiedSkills.length}</p>
            <p className="text-[10px] text-emerald-700 font-medium">Meets or exceeds requirement</p>
          </div>
        </div>
      </div>

      {/* Detailed Skill Comparison Table & Bars */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-md space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-950 flex items-center gap-2">
            <GitCommit className="w-5 h-5 text-blue-600" /> Granular Skill Gap Matrix
          </h2>
          <span className="text-xs text-slate-500 font-medium">
            Sorted by Severity Rank
          </span>
        </div>

        <div className="space-y-4">
          {skillGaps.map(gap => {
            const isCritical = gap.severity === 'critical';
            const isHigh = gap.severity === 'high';
            const isMedium = gap.severity === 'medium';
            const isSatisfied = gap.gapAmount === 0;

            return (
              <div
                key={gap.skillId}
                className={`p-5 rounded-2xl border transition-all space-y-3 ${
                  isCritical 
                    ? 'bg-red-50/40 border-red-200' 
                    : isHigh
                    ? 'bg-amber-50/40 border-amber-200'
                    : isMedium
                    ? 'bg-sky-50/40 border-sky-200'
                    : 'bg-emerald-50/30 border-emerald-200'
                }`}
              >
                {/* Top Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    {isCritical && <AlertOctagon className="w-5 h-5 text-red-600 shrink-0" />}
                    {isHigh && <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />}
                    {isMedium && <Info className="w-5 h-5 text-sky-600 shrink-0" />}
                    {isSatisfied && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}

                    <div>
                      <h4 className="text-sm font-bold text-slate-950">{gap.skillName}</h4>
                      <span className="text-[10px] font-semibold text-slate-500">{gap.category}</span>
                    </div>
                  </div>

                  {/* Severity Badge */}
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border w-fit ${
                    isCritical 
                      ? 'bg-red-100 text-red-800 border-red-200' 
                      : isHigh
                      ? 'bg-amber-100 text-amber-800 border-amber-200'
                      : isMedium
                      ? 'bg-sky-100 text-sky-800 border-sky-200'
                      : 'bg-emerald-100 text-emerald-800 border-emerald-200'
                  }`}>
                    {isSatisfied ? 'Requirement Met ✓' : `Gap Severity: ${gap.severity.toUpperCase()} (+${gap.gapAmount} Lvl)`}
                  </span>
                </div>

                {/* Progress Comparison */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>Current Level: {gap.currentLevel}/5</span>
                    <span>Required Target: {gap.requiredLevel}/5</span>
                  </div>

                  <div className="relative w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                    {/* Required marker */}
                    <div 
                      className="absolute top-0 bottom-0 bg-blue-600 rounded-full opacity-80"
                      style={{ width: `${(gap.requiredLevel / 5) * 100}%` }}
                    />
                    {/* Current level marker overlay */}
                    <div 
                      className="absolute top-0 bottom-0 bg-emerald-500 rounded-full"
                      style={{ width: `${(gap.currentLevel / 5) * 100}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-slate-600 italic">
                    Action Remedy: {gap.recommendedAction}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
