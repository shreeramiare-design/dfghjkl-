
import React from 'react';

const CrisisAlert: React.FC = () => {
  return (
    <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-6 shadow-xl shadow-rose-100/50 animate-bounce-subtle">
      <div className="flex items-start gap-5">
        <div className="w-12 h-12 bg-rose-600 rounded-full flex items-center justify-center text-white shrink-0">
          <i className="fas fa-exclamation-triangle text-2xl"></i>
        </div>
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-rose-800">Please reach out for help</h3>
          <p className="text-rose-700 leading-relaxed">
            I'm concerned about what you've shared. If you are feeling overwhelmed or having thoughts of self-harm, please know that you are not alone and there are people who want to support you right now.
          </p>
          <div className="flex flex-wrap gap-3 mt-4">
            <a 
              href="tel:988" 
              className="px-5 py-2.5 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 flex items-center gap-2 transition-colors"
            >
              <i className="fas fa-phone-alt"></i> Call or Text 988 (USA)
            </a>
            <a 
              href="https://www.findahelpline.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-white border border-rose-200 text-rose-700 rounded-xl font-bold hover:bg-rose-50 flex items-center gap-2 transition-colors"
            >
              <i className="fas fa-globe"></i> International Helplines
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrisisAlert;
