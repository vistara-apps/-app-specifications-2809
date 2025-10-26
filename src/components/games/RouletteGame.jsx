import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Circle, Play } from 'lucide-react';
import { useAccount } from 'wagmi';

export default function RouletteGame() {
  const { isConnected } = useAccount();
  const [betAmount, setBetAmount] = useState('');
  const [selectedBet, setSelectedBet] = useState('red');
  const [isSpinning, setIsSpinning] = useState(false);
  const [lastResult, setLastResult] = useState(null);
  const [gameHistory, setGameHistory] = useState([]);

  const betOptions = [
    { id: 'red', label: 'Red', color: 'text-red-400', multiplier: 2 },
    { id: 'black', label: 'Black', color: 'text-gray-400', multiplier: 2 },
    { id: 'green', label: 'Green (0)', color: 'text-green-400', multiplier: 36 },
    { id: 'even', label: 'Even', color: 'text-blue-400', multiplier: 2 },
    { id: 'odd', label: 'Odd', color: 'text-purple-400', multiplier: 2 },
  ];

  const spinRoulette = async () => {
    if (!isConnected || !betAmount) return;

    setIsSpinning(true);
    
    setTimeout(() => {
      const number = Math.floor(Math.random() * 37); // 0-36
      let color, betType;
      
      if (number === 0) {
        color = 'green';
        betType = 'green';
      } else if ([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(number)) {
        color = 'red';
        betType = number % 2 === 0 ? 'even' : 'odd';
      } else {
        color = 'black';
        betType = number % 2 === 0 ? 'even' : 'odd';
      }

      const won = selectedBet === color || 
                  (selectedBet === 'even' && number % 2 === 0 && number !== 0) ||
                  (selectedBet === 'odd' && number % 2 === 1);
      
      const multiplier = betOptions.find(opt => opt.id === selectedBet)?.multiplier || 2;
      
      setLastResult({ number, color, won, multiplier });
      setGameHistory(prev => [{
        id: Date.now(),
        number,
        color,
        bet: selectedBet,
        amount: betAmount,
        won,
        multiplier
      }, ...prev.slice(0, 4)]);
      
      setIsSpinning(false);
    }, 3000);
  };

  return (
    <div className="card">
      <div className="flex items-center mb-6">
        <Circle className="w-6 h-6 text-accent mr-3" />
        <h3 className="text-xl font-semibold text-white">Roulette</h3>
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

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Choose Your Bet
          </label>
          <div className="grid grid-cols-2 gap-2">
            {betOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setSelectedBet(option.id)}
                className={`p-3 rounded-md border transition-all duration-200 ${
                  selectedBet === option.id
                    ? 'border-primary bg-primary/20'
                    : 'border-gray-700 bg-surface hover:border-gray-600'
                }`}
              >
                <div className={`font-medium ${option.color}`}>{option.label}</div>
                <div className="text-xs text-gray-400">{option.multiplier}x</div>
              </button>
            ))}
          </div>
        </div>

        {/* Roulette Wheel */}
        <div className="flex justify-center py-4">
          <motion.div
            animate={isSpinning ? { rotate: 360 * 5 } : { rotate: 0 }}
            transition={{ duration: 3, ease: "easeOut" }}
            className="w-24 h-24 rounded-full border-4 border-accent bg-gradient-to-r from-red-500 via-black to-green-500 flex items-center justify-center"
          >
            <div className="w-4 h-4 bg-white rounded-full"></div>
          </motion.div>
        </div>

        <button
          onClick={spinRoulette}
          disabled={!isConnected || isSpinning || !betAmount}
          className="btn-accent w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Play className="w-5 h-5" />
          <span>{isSpinning ? 'Spinning...' : 'Spin Wheel'}</span>
        </button>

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
              <div className="text-2xl font-bold">{lastResult.number}</div>
              <div className={`text-sm capitalize ${
                lastResult.color === 'red' ? 'text-red-400' :
                lastResult.color === 'black' ? 'text-gray-400' : 'text-green-400'
              }`}>
                {lastResult.color}
              </div>
              <div className={`text-sm ${lastResult.won ? 'text-green-400' : 'text-red-400'}`}>
                {lastResult.won ? `Won ${lastResult.multiplier}x!` : 'Try again!'}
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
                  <span>{game.number} ({game.color})</span>
                  <span className={game.won ? 'text-green-400' : 'text-red-400'}>
                    {game.won ? `+${(game.amount * game.multiplier).toFixed(4)}` : `-${game.amount}`} OKB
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