
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
            <i className="fas fa-leaf text-xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 leading-none">SereneMind</h1>
            <span className="text-xs text-indigo-500 font-medium uppercase tracking-wider">AI Stress Support</span>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Resources</a>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Privacy</a>
          <button className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-semibold hover:bg-indigo-100 transition-colors">
            Contact Professional
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
