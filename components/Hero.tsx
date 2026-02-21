
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-600/10 blur-[120px] -z-10 rounded-full"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full mb-8">
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
          <span className="text-xs font-semibold tracking-wider uppercase text-gray-300">The Future of Development is Here</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Build <span className="gradient-text">10x Faster</span> <br />
          with AI Workflows
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
          Stop writing boilerplate. Master the art of AI prompting to architect, design, 
          and deploy complex web applications in record time. From concept to code in minutes.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all glow transform hover:scale-105">
            Start Building Free
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-xl transition-all">
            View Case Studies
          </button>
        </div>

        <div className="mt-20 relative">
          <div className="glass rounded-2xl p-4 overflow-hidden shadow-2xl border border-white/20">
            <div className="flex items-center space-x-2 mb-4 px-2">
              <div className="w-3 h-3 bg-red-500/50 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500/50 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500/50 rounded-full"></div>
              <div className="flex-1"></div>
              <div className="text-[10px] text-gray-500 font-mono">dev-terminal — 80x24</div>
            </div>
            <div className="bg-black/40 rounded-lg p-6 font-mono text-left text-sm md:text-base leading-relaxed overflow-x-auto">
              <div className="flex">
                <span className="text-green-400 mr-2">$</span>
                <span className="text-blue-300">npx ai-dev-flow init</span>
              </div>
              <div className="text-gray-400 mt-2">✨ Generating workspace scaffolding...</div>
              <div className="text-gray-400">🤖 Optimizing performance headers...</div>
              <div className="text-gray-400">🎨 Applying modern UI system...</div>
              <div className="text-purple-400 mt-2">✓ Success! Ready to scale to 1M+ users.</div>
              <div className="flex mt-4">
                <span className="text-green-400 mr-2">$</span>
                <span className="text-white animate-pulse">|</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
