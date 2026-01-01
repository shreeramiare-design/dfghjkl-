
import React, { useState, useEffect, useCallback } from 'react';
import { analyzeStress } from './geminiService';
import { AnalysisResult, HistoryItem, StressLevel } from './types';
import Header from './components/Header';
import StressInput from './components/StressInput';
import AnalysisDisplay from './components/AnalysisDisplay';
import CrisisAlert from './components/CrisisAlert';
import HistoryPanel from './components/HistoryPanel';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentResult, setCurrentResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Load history from local storage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('serenemind_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history");
      }
    }
  }, []);

  // Save history to local storage when it changes
  useEffect(() => {
    localStorage.setItem('serenemind_history', JSON.stringify(history));
  }, [history]);

  const handleAnalyze = async () => {
    if (!inputText.trim() || inputText.length < 10) {
      setError("Please share a bit more (at least 10 characters) so I can help better.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setCurrentResult(null);

    try {
      const result = await analyzeStress(inputText);
      setCurrentResult(result);
      
      const newHistoryItem: HistoryItem = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        text: inputText,
        analysis: result
      };
      
      setHistory(prev => [newHistoryItem, ...prev].slice(0, 10)); // Keep last 10
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('serenemind_history');
  };

  const handleReset = () => {
    setInputText('');
    setCurrentResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-8">
          {/* Welcome Intro */}
          {!currentResult && !isAnalyzing && (
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-bold text-slate-800">How are you feeling today?</h2>
              <p className="text-slate-600 max-w-lg mx-auto">
                SereneMind helps you understand your stress levels by analyzing your thoughts. 
                Everything you share here stays in your browser.
              </p>
            </div>
          )}

          {/* Crisis Alert (Persistent if detected) */}
          {currentResult?.isCrisis && <CrisisAlert />}

          {/* Input Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
            <StressInput 
              value={inputText}
              onChange={setInputText}
              onAnalyze={handleAnalyze}
              isLoading={isAnalyzing}
              disabled={isAnalyzing}
            />
            {error && (
              <p className="mt-4 text-sm text-red-500 flex items-center gap-2">
                <i className="fas fa-exclamation-circle"></i> {error}
              </p>
            )}
          </div>

          {/* Analysis Results */}
          {(isAnalyzing || currentResult) && (
            <AnalysisDisplay 
              result={currentResult} 
              isLoading={isAnalyzing} 
              onReset={handleReset}
            />
          )}

          {/* History Panel */}
          {history.length > 0 && !currentResult && !isAnalyzing && (
            <HistoryPanel 
              history={history} 
              onSelect={(item) => {
                setInputText(item.text);
                setCurrentResult(item.analysis);
              }}
              onClear={clearHistory}
            />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
