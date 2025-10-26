import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Play } from 'lucide-react';
import { useAccount } from 'wagmi';

export default function SlotsGame() {
  const { isConnected } = useAccount();
  const [betAmount, setBetAmount] = useState('');
  const [isSpinning, setIsSpinning] = useState(false);
  const [reels, setReels] = useState(['🍒', '🍋', '🍊']);
  const [lastResult, setLastResult] = useState(null);
  const [gameHistory, setGameHistory] = useState([]);

  const symbols = ['🍒', '🍋', '🍊', '🍇', '⭐', '💎', '🔔'];
  const payouts = {
    '💎💎💎': 100,
    '⭐⭐⭐': 50,
    '🔔🔔🔔': 25,
    '🍇🍇🍇': 15,
    '🍊🍊🍊': 10,
    '🍋🍋🍋': 8,
    '🍒🍒🍒': 5,
  };

  const spinSlots = async () => {
    if (!isConnected || !betAmount) return;

    setIsSpinning(true);
    
    // Animate spinning
    const spinDuration = 2500;
    const spinInterval = 100;
    let spins = 0;
    const maxSpins = spinDuration / spinInterval;

    const spinAnimation = setInterval(() => {
      setReels([
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)]
      ]);
      spins++;

      if (spins >= maxSpins) {
        clearInterval(spinAnimation);
        
        // Final result
        const finalReels = [
          symbols[Math.floor(Math.random() * symbols.length)],
          symbols[Math.floor(Math.random() * symbols.length)],
          symbols[Math.floor(Math.random() * symbols.length)]
        ];
        
        setReels(finalReels);
        
        const combination = finalReels.join('');
        const multiplier = payouts[combination] || 0;
        const won = multiplier > 0;
        
        setLastResult({ reels: finalReels, won, multiplier });
        setGameHistory(prev => [{
          id: Date.now(),
          reels: finalReels,
          bet: betAmount,
          won,
          multiplier: multiplier || 0
        }, ...prev.slice(0, 4)]);
        
        setIsSpinning(false);
      }
    }, spinInterval);
  };

  return (
    <div className="card">
      <div className="flex items-center mb-6">
        <Zap className="w-6 h-6 text-primary mr-3" />
        <h3 className="text-xl font-semibold text-white">Slots</h3>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Bet Amount (OKB)
          </label>
          <input
            type="number"
            value={betAmount}
            onChange={(e) => setBetAmount(e.target.value)}
            placeholder="0.01"
            className="input-field w-full"
          />
        </div>

        {/* Slot Machine */}
        <div className="bg-surface border-2 border-accent rounded-lg p-6">
          <div className="flex justify-center space-x-4 mb-4">
            {reels.map((symbol, index) => (
              <motion.div
                key={index}
                animate={isSpinning ? { y: [-20, 0, -20] } : { y: 0 }}
                transition={{
                  duration: 0.1,
                  repeat: isSpinning ? Infinity : 0,
                  delay: index * 0.05
                }}
                className="w-16 h-16 bg-bg border-2 border-gray-700 rounded-lg flex items-center justify-center text-3xl"
              >
                {symbol}
              </motion.div>
            ))}
          </div>
          
          <button
            onClick={spinSlots}
            disabled={!isConnected || isSpinning || !betAmount}
            className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play className="w-5 h-5" />
            <span>{isSpinning ? 'Spinning...' : 'Spin Reels'}</span>
          </button>
        </div>

        {/* Payout Table */}
        <div>
          <h4 className="text-sm font-medium text-gray-300 mb-2">Payout Table</h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {Object.entries(payouts).map(([combo, multiplier]) => (
              <div key={combo} className="flex justify-between bg-surface/50 p-2 rounded">
                <span>{combo.match(/.{1}/g).join(' ')}</span>
                <span className="text-green-400">{multiplier}x</span>
              </div>
            ))}
          </div>
        </div>

        {/* Last Result */}
        {lastResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-4 rounded-lg border-2 ${
              lastResult.won ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'
            }`}
          >
            <div className="text-center">
              <div className="text-lg mb-1">{lastResult.reels.join(' ')}</div>
              <div className={`text-sm ${lastResult.won ? 'text-green-400' : 'text-red-400'}`}>
                {lastResult.won ? `Won ${lastResult.multiplier}x!` : 'No match this time!'}
              </div>
            </div>
          </motion.div>
        )}

        {/* Game History */}
        {gameHistory.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-300 mb-2">Recent Spins</h4>
            <div className="space-y-2">
              {gameHistory.map((game) => (
                <div key={game.id} className="flex justify-between text-sm bg-surface/50 p-2 rounded">
                  <span>{game.reels.join(' ')}</span>
                  <span className={game.won ? 'text-green-400' : 'text-red-400'}>
                    {game.won ? `+${(game.bet * game.multiplier).toFixed(4)}` : `-${game.bet}`} OKB
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}