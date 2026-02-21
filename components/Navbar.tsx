
import React, { useState } from 'react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold gradient-text">AI DevFlow</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#features" className="hover:text-blue-400 transition px-3 py-2 text-sm font-medium">Features</a>
              <a href="#playground" className="hover:text-blue-400 transition px-3 py-2 text-sm font-medium">AI Playground</a>
              <a href="#pricing" className="hover:text-blue-400 transition px-3 py-2 text-sm font-medium">Pricing</a>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-bold transition glow">
                Get Started
              </button>
            </div>
          </div>
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10"
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {isOpen && (
        <div className="md:hidden glass border-t border-white/10 px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <a href="#features" className="block px-3 py-2 text-base font-medium hover:bg-white/5">Features</a>
          <a href="#playground" className="block px-3 py-2 text-base font-medium hover:bg-white/5">AI Playground</a>
          <a href="#pricing" className="block px-3 py-2 text-base font-medium hover:bg-white/5">Pricing</a>
          <button className="w-full mt-2 bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-bold">Get Started</button>
        </div>
      )}
    </nav>
  );
};
