
import React, { useState } from 'react';
import { getDevEfficiencyTip } from '../services/geminiService';

export const AIAssistantDemo: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResponse('');
    const tip = await getDevEfficiencyTip(input);
    setResponse(tip);
    setLoading(false);
  };

  return (
    <section id="playground" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[600px] h-[600px] bg-purple-600/10 blur-[100px] -z-10 rounded-full"></div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass p-8 md:p-12 rounded-3xl border border-white/20 shadow-2xl">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-12 h-12 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold">DevFlow AI Assistant</h2>
              <p className="text-sm text-gray-400">Powered by Gemini - Ask about any dev bottleneck</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="relative">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g., How can I use AI to speed up unit testing in React?"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-white placeholder-gray-500"
                onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
              />
              <button 
                onClick={handleAsk}
                disabled={loading}
                className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:opacity-50 text-white font-bold rounded-lg transition-all"
              >
                {loading ? (
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : 'Ask'}
              </button>
            </div>

            {response && (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">AI Strategy</span>
                </div>
                <div className="text-gray-200 leading-relaxed whitespace-pre-wrap italic">
                  "{response}"
                </div>
              </div>
            )}
            
            {!response && !loading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                {['Refactor slow components', 'Write Prisma schemas', 'Generate documentation', 'Optimize SQL queries'].map(suggestion => (
                  <button 
                    key={suggestion}
                    onClick={() => setInput(`How do I use AI to ${suggestion.toLowerCase()}?`)}
                    className="text-left px-4 py-2 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 text-xs text-gray-400 transition-all"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
