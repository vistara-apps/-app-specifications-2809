import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import GameSection from './components/GameSection';
import LiquiditySection from './components/LiquiditySection';
import StatsSection from './components/StatsSection';

function App() {
  const [activeTab, setActiveTab] = useState('games');

  return (
    <div className="min-h-screen gradient-bg">
      <Header />
      <Hero />
      
      <div className="max-w-7xl mx-auto px-6 py-xl">
        {/* Navigation Tabs */}
        <div className="flex justify-center mb-xl">
          <div className="flex bg-surface rounded-lg p-2 border border-gray-800">
            {['games', 'liquidity', 'stats'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-md font-semibold transition-all duration-200 capitalize ${
                  activeTab === tab
                    ? 'bg-primary text-white shadow-button'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Content Sections */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'games' && <GameSection />}
          {activeTab === 'liquidity' && <LiquiditySection />}
          {activeTab === 'stats' && <StatsSection />}
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-lg">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-400">
          <p>&copy; 2024 FortuneFlow Casino. Provably fair gaming on X Layer.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;