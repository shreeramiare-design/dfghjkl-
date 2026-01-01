
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-12 mt-12">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <div className="flex justify-center gap-6 mb-8 text-slate-400 text-xl">
          <a href="#" className="hover:text-indigo-600 transition-colors"><i className="fab fa-twitter"></i></a>
          <a href="#" className="hover:text-indigo-600 transition-colors"><i className="fab fa-github"></i></a>
          <a href="#" className="hover:text-indigo-600 transition-colors"><i className="fas fa-envelope"></i></a>
        </div>
        
        <div className="space-y-4 max-w-2xl mx-auto">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Medical Disclaimer</p>
          <p className="text-xs text-slate-500 leading-relaxed">
            SereneMind is an AI-powered educational tool designed to promote mindfulness and self-reflection. 
            It is not a substitute for professional medical advice, diagnosis, or treatment. 
            Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
          </p>
          <div className="pt-4 text-xs text-slate-400">
            &copy; {new Date().getFullYear()} SereneMind. Built for emotional well-being.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
