import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, Users } from 'lucide-react';
import { useAccount } from 'wagmi';

export default function LiquiditySection() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState('provide');
  const [amount, setAmount] = useState('');
  const [selectedToken, setSelectedToken] = useState('OKB');

  const pools = [
    {
      token: 'OKB',
      tvl: '1,234,567',
      apy: '12.5',
      yourStake: '0',
      earnings: '0'
    },
    {
      token: 'USDT',
      tvl: '890,123',
      apy: '8.7',
      yourStake: '0',
      earnings: '0'
    }
  ];

  const handleProvide = () => {
    if (!isConnected || !amount) return;
    // Simulate transaction
    console.log(`Providing ${amount} ${selectedToken} liquidity`);
  };

  const handleWithdraw = () => {
    if (!isConnected || !amount) return;
    // Simulate transaction
    console.log(`Withdrawing ${amount} ${selectedToken} liquidity`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4 text-white">Liquidity Pools</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Provide liquidity to casino games and earn a share of the house edge plus additional DeFi yield.
          Your funds help back player bets while generating passive income.
        </p>
      </div>

      {/* Pool Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="card text-center">
          <DollarSign className="w-8 h-8 text-primary mx-auto mb-2" />
          <div className="text-2xl font-bold text-white">$2.1M</div>
          <div className="text-sm text-gray-400">Total Value Locked</div>
        </div>
        <div className="card text-center">
          <TrendingUp className="w-8 h-8 text-accent mx-auto mb-2" />
          <div className="text-2xl font-bold text-white">10.6%</div>
          <div className="text-sm text-gray-400">Average APY</div>
        </div>
        <div className="card text-center">
          <Users className="w-8 h-8 text-primary mx-auto mb-2" />
          <div className="text-2xl font-bold text-white">456</div>
          <div className="text-sm text-gray-400">Active LPs</div>
        </div>
        <div className="card text-center">
          <TrendingDown className="w-8 h-8 text-accent mx-auto mb-2" />
          <div className="text-2xl font-bold text-white">2.3%</div>
          <div className="text-sm text-gray-400">House Edge</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Liquidity Interface */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex mb-6">
              <button
                onClick={() => setActiveTab('provide')}
                className={`flex-1 py-3 px-4 rounded-l-lg font-medium transition-colors ${
                  activeTab === 'provide'
                    ? 'bg-primary text-white'
                    : 'bg-surface text-gray-400 hover:text-white'
                }`}
              >
                Provide Liquidity
              </button>
              <button
                onClick={() => setActiveTab('withdraw')}
                className={`flex-1 py-3 px-4 rounded-r-lg font-medium transition-colors ${
                  activeTab === 'withdraw'
                    ? 'bg-primary text-white'
                    : 'bg-surface text-gray-400 hover:text-white'
                }`}
              >
                Withdraw
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Select Token
                </label>
                <select
                  value={selectedToken}
                  onChange={(e) => setSelectedToken(e.target.value)}
                  className="input-field w-full"
                >
                  <option value="OKB">OKB</option>
                  <option value="USDT">USDT</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Amount
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.0"
                    className="input-field w-full pr-20"
                  />
                  <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs bg-primary text-white px-2 py-1 rounded">
                    MAX
                  </button>
                </div>
              </div>

              {activeTab === 'provide' && (
                <div className="bg-surface/50 p-4 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-300 mb-2">You will receive:</h4>
                  <div className="text-lg font-semibold text-white">
                    {amount || '0'} LP-{selectedToken} tokens
                  </div>
                  <div className="text-sm text-gray-400">
                    Estimated APY: {selectedToken === 'OKB' ? '12.5%' : '8.7%'}
                  </div>
                </div>
              )}

              <button
                onClick={activeTab === 'provide' ? handleProvide : handleWithdraw}
                disabled={!isConnected || !amount}
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
                  activeTab === 'provide'
                    ? 'btn-primary'
                    : 'btn-accent'
                }`}
              >
                {!isConnected
                  ? 'Connect Wallet'
                  : activeTab === 'provide'
                  ? 'Provide Liquidity'
                  : 'Withdraw Liquidity'
                }
              </button>
            </div>
          </div>
        </div>

        {/* Pool Information */}
        <div>
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4">Active Pools</h3>
            <div className="space-y-4">
              {pools.map((pool) => (
                <div key={pool.token} className="border border-gray-700 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-white">{pool.token}</span>
                    <span className="text-green-400">{pool.apy}% APY</span>
                  </div>
                  <div className="space-y-1 text-sm text-gray-400">
                    <div className="flex justify-between">
                      <span>TVL:</span>
                      <span>${pool.tvl}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Your Stake:</span>
                      <span>{pool.yourStake} {pool.token}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Earnings:</span>
                      <span className="text-green-400">{pool.earnings} {pool.token}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card mt-6">
            <h3 className="text-lg font-semibold text-white mb-4">How It Works</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Provide tokens to back casino games</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Earn from house edge on all bets</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Receive additional DeFi yield</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0"></div>
                <span>Withdraw anytime with LP tokens</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}