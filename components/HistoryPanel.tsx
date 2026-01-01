
import React from 'react';
import { HistoryItem, StressLevel } from '../types';

interface HistoryPanelProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect, onClear }) => {
  const getBadgeClass = (level: StressLevel) => {
    switch (level) {
      case StressLevel.LOW: return 'bg-emerald-100 text-emerald-700';
      case StressLevel.MODERATE: return 'bg-amber-100 text-amber-700';
      case StressLevel.HIGH: return 'bg-orange-100 text-orange-700';
      case StressLevel.CRITICAL: return 'bg-rose-100 text-rose-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <i className="fas fa-history text-indigo-400"></i> Recent Activity
        </h4>
        <button 
          onClick={onClear}
          className="text-xs font-bold text-slate-400 hover:text-rose-500 uppercase tracking-widest transition-colors"
        >
          Clear All
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {history.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item)}
            className="text-left bg-white p-4 rounded-xl border border-slate-100 hover:border-indigo-300 hover:shadow-md transition-all group"
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${getBadgeClass(item.analysis.level)}`}>
                {item.analysis.level}
              </span>
              <span className="text-[10px] font-medium text-slate-400">
                {new Date(item.timestamp).toLocaleDateString()}
              </span>
            </div>
            <p className="text-sm text-slate-700 line-clamp-2 italic mb-3">"{item.text}"</p>
            <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 group-hover:translate-x-1 transition-transform">
              View Analysis <i className="fas fa-arrow-right"></i>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default HistoryPanel;
