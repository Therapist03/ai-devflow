
import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { AIAssistantDemo } from './components/AIAssistantDemo';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-blue-500/30">
      <Navbar />
      <main>
        <Hero />
        
        {/* Statistics Bar */}
        <section className="py-12 glass border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-around gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-extrabold gradient-text">92%</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">Faster Prototyping</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-extrabold gradient-text">65k+</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">Active Developers</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-extrabold gradient-text">0ms</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">Legacy Bottlenecks</div>
            </div>
          </div>
        </section>

        <Features />
        
        <AIAssistantDemo />

        {/* CTA Section */}
        <section className="py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/20 via-transparent to-purple-600/20 -z-10"></div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Ship?</h2>
              <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">
                Join the revolution of AI-first developers. Start your 14-day free trial today. 
                No credit card required.
              </p>
              <button className="px-10 py-5 bg-white text-black font-extrabold rounded-2xl hover:bg-gray-200 transition-all shadow-xl hover:shadow-white/10">
                Create Account Now
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
