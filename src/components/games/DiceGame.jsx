import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Dice6, Play } from 'lucide-react';
import { useAccount } from 'wagmi';

export default function DiceGame() {
  const { isConnected } = useAccount();
  const [betAmount, setBetAmount] = useState('');
  const [targetNumber, setTargetNumber] = useState(50);
  const [isRolling, setIsRolling] = useState(false);
  const [lastRoll, setLastRoll] = useState(null);
  const [gameHistory, setGameHistory] = useState([]);

  const rollDice = async () => {
    if (!isConnected || !betAmount) return;

    setIsRolling(true);
    
    // Simulate rolling animation
    setTimeout(() => {
      const roll = Math.floor(Math.random() * 100) + 1;
      const won = roll < targetNumber;
      const multiplier = won ? (99 / (targetNumber - 1)).toFixed(2) : 0;
      
      setLastRoll({ roll, won, multiplier });
      setGameHistory(prev => [{
        id: Date.now(),
        roll,
        target: targetNumber,
        bet: betAmount,
        won,
        multiplier
      }, ...prev.slice(0, 4)]);
      
      setIsRolling(false);
    }, 2000);
  };

  const winChance = ((targetNumber - 1) / 99 * 100).toFixed(1);
  const multiplier = (99 / (targetNumber - 1)).toFixed(2);

  return (
    <div className="card">
      <div className="flex items-center mb-6">
        <Dice6 className="w-6 h-6 text-primary mr-3" />
        <h3 className="text-xl font-semibold text-white">Dice Roll</h3>
      </div>

      {/* Game Interface */}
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

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Roll Under: {targetNumber}
          </label>
          <input
            type="range"
            min="2"
            max="98"
            value={targetNumber}
            onChange={(e) => setTargetNumber(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>Win Chance: {winChance}%</span>
            <span>Multiplier: {multiplier}x</span>
          </div>
        </div>

        <button
          onClick={rollDice}
          disabled={!isConnected || isRolling || !betAmount}
          className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isRolling ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
            >
              <Dice6 className="w-5 h-5" />
            </motion.div>
          ) : (
            <Play className="w-5 h-5" />
          )}
          <span>{isRolling ? 'Rolling...' : 'Roll Dice'}</span>
        </button>

        {/* Last Roll Result */}
        {lastRoll && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-4 rounded-lg border-2 ${
              lastRoll.won ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'
            }`}
          >
            <div className="text-center">
              <div className="text-2xl font-bold">{lastRoll.roll}</div>
              <div className={`text-sm ${lastRoll.won ? 'text-green-400' : 'text-red-400'}`}>
                {lastRoll.won ? `Won ${lastRoll.multiplier}x!` : 'Better luck next time!'}
              </div>
            </div>
          </motion.div>
        )}

        {/* Game History */}
        {gameHistory.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-300 mb-2">Recent Rolls</h4>
            <div className="space-y-2">
              {gameHistory.map((game) => (
                <div key={game.id} className="flex justify-between text-sm bg-surface/50 p-2 rounded">
                  <span>Roll: {game.roll}</span>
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