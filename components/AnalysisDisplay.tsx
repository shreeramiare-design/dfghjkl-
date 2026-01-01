
import React from 'react';
import { AnalysisResult, StressLevel } from '../types';

interface AnalysisDisplayProps {
  result: AnalysisResult | null;
  isLoading: boolean;
  onReset: () => void;
}

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ result, isLoading, onReset }) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 space-y-6 animate-pulse">
        <div className="h-4 bg-slate-200 rounded w-1/4"></div>
        <div className="h-32 bg-slate-100 rounded-xl"></div>
        <div className="grid grid-cols-2 gap-4">
          <div className="h-20 bg-slate-100 rounded-xl"></div>
          <div className="h-20 bg-slate-100 rounded-xl"></div>
        </div>
        <div className="h-24 bg-slate-100 rounded-xl"></div>
      </div>
    );
  }

  if (!result) return null;

  const getLevelColor = (level: StressLevel) => {
    switch (level) {
      case StressLevel.LOW: return 'bg-emerald-500';
      case StressLevel.MODERATE: return 'bg-amber-500';
      case StressLevel.HIGH: return 'bg-orange-600';
      case StressLevel.CRITICAL: return 'bg-rose-600';
      default: return 'bg-slate-500';
    }
  };

  const getLevelBg = (level: StressLevel) => {
    switch (level) {
      case StressLevel.LOW: return 'bg-emerald-50';
      case StressLevel.MODERATE: return 'bg-amber-50';
      case StressLevel.HIGH: return 'bg-orange-50';
      case StressLevel.CRITICAL: return 'bg-rose-50';
      default: return 'bg-slate-50';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Header Summary */}
        <div className={`p-6 border-b border-slate-100 flex items-center justify-between ${getLevelBg(result.level)}`}>
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${getLevelColor(result.level)}`}>
              <i className="fas fa-heartbeat text-xl"></i>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">{result.level} Stress Level</h3>
              <p className="text-sm text-slate-600 font-medium">Dominant Emotion: <span className="text-slate-900">{result.dominantEmotion}</span></p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-black text-slate-900">{result.score}<span className="text-sm font-normal text-slate-400">/10</span></div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Stress Score</div>
          </div>
        </div>

        {/* Meter */}
        <div className="px-8 py-6">
          <div className="relative h-4 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className={`absolute top-0 left-0 h-full transition-all duration-1000 ease-out ${getLevelColor(result.level)}`}
              style={{ width: `${result.score * 10}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-400 uppercase">
            <span>Relaxed</span>
            <span>Balanced</span>
            <span>Tense</span>
            <span>Overwhelmed</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          <section>
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <i className="fas fa-comment-dots text-indigo-500"></i> Serene's Feedback
            </h4>
            <blockquote className="text-lg italic text-slate-700 leading-relaxed border-l-4 border-indigo-200 pl-4 py-1">
              "{result.empatheticResponse}"
            </blockquote>
          </section>

          <section>
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <i className="fas fa-magnifying-glass-chart text-indigo-500"></i> Stress Summary
            </h4>
            <p className="text-slate-600 leading-relaxed">{result.summary}</p>
          </section>

          <section>
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <i className="fas fa-spa text-indigo-500"></i> Recommended Coping Strategies
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.copingStrategies.map((strategy, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50 hover:border-indigo-200 hover:bg-white transition-all group">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <i className={`fas ${
                        strategy.type === 'breathing' ? 'fa-wind' : 
                        strategy.type === 'mindfulness' ? 'fa-brain' : 
                        strategy.type === 'physical' ? 'fa-person-walking' : 'fa-palette'
                      }`}></i>
                    </span>
                    <h5 className="font-bold text-slate-800">{strategy.title}</h5>
                  </div>
                  <p className="text-sm text-slate-600">{strategy.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="p-4 bg-slate-50 flex justify-center border-t border-slate-100">
           <button 
             onClick={onReset}
             className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-2"
           >
             <i className="fas fa-rotate-left"></i> Analyze Something Else
           </button>
        </div>
      </div>
    </div>
  );
};

export default AnalysisDisplay;
