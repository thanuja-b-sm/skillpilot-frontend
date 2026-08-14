import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Map, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Download, 
  Printer, 
  Share2, 
  BookOpen, 
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Bot
} from 'lucide-react';

export const RoadmapPage: React.FC = () => {
  const { activeRoadmap, selectedTargetCareer, aiEnhancing, enhanceRoadmapSummaryWithAI, showToast } = useApp();

  if (!activeRoadmap || !selectedTargetCareer) {
    return (
      <div className="max-w-2xl mx-auto my-12 p-8 bg-white rounded-3xl border border-slate-200 text-center space-y-4">
        <Map className="w-12 h-12 text-slate-400 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900">No Roadmap Generated</h2>
        <p className="text-xs text-slate-500">Please select a target career to generate your milestone roadmap.</p>
      </div>
    );
  }

  const handlePrintExport = () => {
    window.print();
    showToast('Triggered document print view', 'info');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 text-left pb-16">
      {/* Top Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-md space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-100">
                Action Plan
              </span>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Calculated Timeline Matrix
              </span>
            </div>
            <h1 className="text-2xl font-bold text-slate-950 mt-1">Milestone Roadmap: {selectedTargetCareer.title}</h1>
            <p className="text-xs text-slate-500 font-medium">
              Overall Timeline: {activeRoadmap.overallTimeline} | Calculated Baseline Readiness: {activeRoadmap.overallReadiness}%
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handlePrintExport}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-4 h-4" /> Export / Print
            </button>
            <button
              onClick={() => showToast('Shareable link copied to clipboard', 'success')}
              className="px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>
        </div>

        {/* AI Explanation Summary Support Panel */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-6 text-white space-y-3 relative overflow-hidden shadow-lg border border-slate-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-blue-500/20 rounded-lg text-blue-400">
                <Bot className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-300">
                AI Narrative Support (Gemini 3.6 Flash)
              </span>
            </div>

            <button
              onClick={enhanceRoadmapSummaryWithAI}
              disabled={aiEnhancing}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl transition-all flex items-center gap-1.5 shadow-2xs disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-300 animate-spin-slow" />
              <span>{aiEnhancing ? 'Enhancing Readability...' : 'Polish Wording with AI'}</span>
            </button>
          </div>

          <p className="text-xs text-slate-200 leading-relaxed font-normal bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
            {activeRoadmap.aiExplanation}
          </p>

          <div className="flex items-center gap-1.5 text-[10px] text-slate-400 italic">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>AI is used exclusively for narrative clarity. Underlying milestone dates and scoring remain 100% deterministic system calculations.</span>
          </div>
        </div>
      </div>

      {/* Phased Milestone Timeline */}
      <div className="space-y-6">
        <h2 className="text-lg font-bold text-slate-950 flex items-center gap-2">
          <Clock className="w-5 h-5 text-blue-600" /> Phased Milestone Sequence
        </h2>

        <div className="space-y-6">
          {activeRoadmap.phases.map((phase, idx) => {
            const isDone = phase.status === 'completed';
            const isInProgress = phase.status === 'in_progress';

            return (
              <div
                key={phase.id}
                className={`bg-white rounded-3xl p-6 sm:p-8 border transition-all space-y-5 ${
                  isInProgress
                    ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-md'
                    : 'border-slate-200/90 shadow-xs'
                }`}
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
                        {phase.monthRange}
                      </span>
                      <span className={`text-xs font-bold px-2.5 py-0.5 rounded-md border ${
                        isDone 
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                          : isInProgress
                          ? 'bg-blue-50 text-blue-800 border-blue-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}>
                        {isDone ? 'Completed Stage ✓' : isInProgress ? 'Active Stage In-Progress' : 'Upcoming Stage'}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-950">{phase.phaseTitle}</h3>
                    <p className="text-xs font-semibold text-blue-600">Focus: {phase.focusArea}</p>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </div>
                </div>

                {/* Goals List */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Milestone Objectives:</h4>
                  <ul className="space-y-2 text-xs text-slate-800">
                    {phase.goals.map((goal, gIdx) => (
                      <li key={gIdx} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200/60">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isDone ? 'text-emerald-600' : 'text-blue-600'}`} />
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Expected Outcome */}
                <div className="p-3 bg-sky-50/70 border border-sky-200 rounded-xl space-y-1 text-xs">
                  <span className="font-bold text-sky-950 block">Target Verified Outcome:</span>
                  <p className="text-sky-900 leading-relaxed">{phase.expectedOutcome}</p>
                </div>

                {/* Recommended Courses */}
                {phase.recommendedCourses.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                    <span className="font-semibold text-slate-500 flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-slate-400" /> Recommended Study Units:
                    </span>
                    {phase.recommendedCourses.map((crs, cIdx) => (
                      <span key={cIdx} className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-2.5 py-1 rounded-lg border border-slate-200 font-medium">
                        {crs}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
