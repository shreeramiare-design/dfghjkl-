
import React from 'react';

interface StressInputProps {
  value: string;
  onChange: (val: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
  disabled: boolean;
}

const StressInput: React.FC<StressInputProps> = ({ value, onChange, onAnalyze, isLoading, disabled }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-700 uppercase tracking-tight">Your Thoughts</label>
        <span className="text-xs text-slate-400">{value.length} characters</span>
      </div>
      <textarea
        className="w-full min-h-[160px] p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-800 placeholder:text-slate-400 resize-none"
        placeholder="How has your day been? What's on your mind? Feel free to vent or reflect..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      />
      <div className="flex justify-end">
        <button
          onClick={onAnalyze}
          disabled={disabled || !value.trim()}
          className={`
            px-8 py-3 rounded-xl font-bold text-white shadow-lg transition-all flex items-center gap-2
            ${disabled || !value.trim() 
              ? 'bg-slate-300 cursor-not-allowed shadow-none' 
              : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95 shadow-indigo-200'}
          `}
        >
          {isLoading ? (
            <>
              <i className="fas fa-circle-notch animate-spin"></i>
              Analyzing...
            </>
          ) : (
            <>
              <i className="fas fa-wand-magic-sparkles"></i>
              Analyze Stress
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default StressInput;
