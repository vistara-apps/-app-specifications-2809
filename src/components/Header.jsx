import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Dice6, Zap } from 'lucide-react';

export default function Header() {
  return (
    <header className="border-b border-gray-800 backdrop-blur-sm bg-bg/80 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Dice6 className="w-8 h-8 text-primary animate-float" />
              <Zap className="w-4 h-4 text-accent absolute -top-1 -right-1" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">FortuneFlow</h1>
              <p className="text-xs text-gray-400">X Layer Casino</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#games" className="text-gray-300 hover:text-white transition-colors">Games</a>
            <a href="#liquidity" className="text-gray-300 hover:text-white transition-colors">Liquidity</a>
            <a href="#stats" className="text-gray-300 hover:text-white transition-colors">Stats</a>
          </nav>

          {/* Wallet Connection */}
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}