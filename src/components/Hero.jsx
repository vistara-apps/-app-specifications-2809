import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, DollarSign } from 'lucide-react';

export default function Hero() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Unleash Trustless Gaming
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Experience provably fair crypto casino games on X Layer with transparent outcomes, 
            fast payouts, and ultra-low fees powered by OKB.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg px-8 py-4">
              Start Playing Now
            </button>
            <button className="btn-accent text-lg px-8 py-4">
              Provide Liquidity
            </button>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-8"
        >
          <div className="card text-center hover:scale-105 transition-transform duration-300">
            <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Provably Fair</h3>
            <p className="text-gray-400">Every game outcome is verifiable on-chain using our RF-RNG system</p>
          </div>
          
          <div className="card text-center hover:scale-105 transition-transform duration-300">
            <Zap className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
            <p className="text-gray-400">Instant game results with X Layer's fast finality and low gas costs</p>
          </div>
          
          <div className="card text-center hover:scale-105 transition-transform duration-300">
            <DollarSign className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Earn Yield</h3>
            <p className="text-gray-400">Provide liquidity and earn from house edge plus DeFi yield</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}