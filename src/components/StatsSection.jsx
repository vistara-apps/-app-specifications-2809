import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Users, Zap } from 'lucide-react';

export default function StatsSection() {
  const stats = [
    { label: 'Total Volume', value: '$12.5M', icon: BarChart3, change: '+15.2%' },
    { label: 'Active Players', value: '2,847', icon: Users, change: '+8.7%' },
    { label: 'Games Played', value: '45,623', icon: Zap, change: '+23.1%' },
    { label: 'House Edge', value: '2.3%', icon: TrendingUp, change: '-0.1%' },
  ];

  const recentGames = [
    { player: '0x1234...5678', game: 'Dice', bet: '0.5 OKB', result: 'Won', payout: '1.0 OKB', time: '2m ago' },
    { player: '0xabcd...efgh', game: 'Roulette', bet: '0.1 OKB', result: 'Lost', payout: '-', time: '3m ago' },
    { player: '0x9876...5432', game: 'Slots', bet: '0.2 OKB', result: 'Won', payout: '2.0 OKB', time: '5m ago' },
    { player: '0xfedc...ba98', game: 'Dice', bet: '1.0 OKB', result: 'Won', payout: '1.8 OKB', time: '7m ago' },
    { player: '0x1111...2222', game: 'Roulette', bet: '0.3 OKB', result: 'Lost', payout: '-', time: '10m ago' },
  ];

  const topPlayers = [
    { rank: 1, player: '0x1234...5678', profit: '+15.7 OKB', games: 234 },
    { rank: 2, player: '0xabcd...efgh', profit: '+12.3 OKB', games: 189 },
    { rank: 3, player: '0x9876...5432', profit: '+8.9 OKB', games: 156 },
    { rank: 4, player: '0xfedc...ba98', profit: '+6.2 OKB', games: 98 },
    { rank: 5, player: '0x1111...2222', profit: '+4.1 OKB', games: 87 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4 text-white">Casino Statistics</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Real-time analytics and transparency data for FortuneFlow Casino on X Layer.
          All data is verifiable on-chain.
        </p>
      </div>

      {/* Key Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="card text-center hover:scale-105 transition-transform duration-300"
          >
            <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-sm text-gray-400 mb-2">{stat.label}</div>
            <div className={`text-xs font-medium ${
              stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'
            }`}>
              {stat.change} (24h)
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Games */}
        <div className="card">
          <h3 className="text-xl font-semibold text-white mb-6">Recent Games</h3>
          <div className="space-y-3">
            {recentGames.map((game, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center justify-between p-3 bg-surface/50 rounded-lg border border-gray-700"
              >
                <div>
                  <div className="font-medium text-white">{game.player}</div>
                  <div className="text-sm text-gray-400">{game.game} • {game.bet}</div>
                </div>
                <div className="text-right">
                  <div className={`font-medium ${
                    game.result === 'Won' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {game.result}
                  </div>
                  <div className="text-sm text-gray-400">
                    {game.payout !== '-' ? game.payout : game.time}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Top Players Leaderboard */}
        <div className="card">
          <h3 className="text-xl font-semibold text-white mb-6">Top Players (24h)</h3>
          <div className="space-y-3">
            {topPlayers.map((player, index) => (
              <motion.div
                key={player.rank}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center justify-between p-3 bg-surface/50 rounded-lg border border-gray-700"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    player.rank === 1 ? 'bg-yellow-500 text-black' :
                    player.rank === 2 ? 'bg-gray-400 text-black' :
                    player.rank === 3 ? 'bg-orange-500 text-black' :
                    'bg-primary text-white'
                  }`}>
                    {player.rank}
                  </div>
                  <div>
                    <div className="font-medium text-white">{player.player}</div>
                    <div className="text-sm text-gray-400">{player.games} games</div>
                  </div>
                </div>
                <div className="text-green-400 font-medium">
                  {player.profit}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* RNG Verification */}
      <div className="card">
        <h3 className="text-xl font-semibold text-white mb-6">Provably Fair Verification</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-2">100%</div>
            <div className="text-sm text-gray-400">Games Verifiable</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent mb-2">45,623</div>
            <div className="text-sm text-gray-400">Seeds Generated</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-2">0</div>
            <div className="text-sm text-gray-400">Disputed Results</div>
          </div>
        </div>
        <div className="mt-6 p-4 bg-surface/50 rounded-lg border border-gray-700">
          <p className="text-sm text-gray-300">
            Every game outcome uses our RF-RNG system combining commit-reveal schemes with X Layer block hashes.
            Players can verify any result using the provided seeds and block data.
          </p>
        </div>
      </div>
    </motion.div>
  );
}