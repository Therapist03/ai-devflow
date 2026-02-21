
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 pt-16 pb-8 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <span className="text-2xl font-bold gradient-text mb-6 block">AI DevFlow</span>
            <p className="text-gray-500 max-w-sm">
              Empowering the next generation of developers with cutting-edge AI orchestration tools. 
              Build faster, scale further, dream bigger.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-blue-400">Documentation</a></li>
              <li><a href="#" className="hover:text-blue-400">API Reference</a></li>
              <li><a href="#" className="hover:text-blue-400">Community</a></li>
              <li><a href="#" className="hover:text-blue-400">Changelog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Connect</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-blue-400">Twitter</a></li>
              <li><a href="#" className="hover:text-blue-400">GitHub</a></li>
              <li><a href="#" className="hover:text-blue-400">Discord</a></li>
              <li><a href="#" className="hover:text-blue-400">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs">© 2024 AI DevFlow Inc. All rights reserved.</p>
          <div className="flex space-x-6 text-xs text-gray-600">
            <a href="#" className="hover:text-gray-400">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400">Terms of Service</a>
            <a href="#" className="hover:text-gray-400">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
