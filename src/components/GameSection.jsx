import React from 'react';
import { motion } from 'framer-motion';
import DiceGame from './games/DiceGame';
import RouletteGame from './games/RouletteGame';
import SlotsGame from './games/SlotsGame';

export default function GameSection() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4 text-white">Casino Games</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Experience provably fair gaming with our on-chain random number generation. 
          Every outcome is verifiable and transparent.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <DiceGame />
        <RouletteGame />
        <SlotsGame />
      </div>
    </motion.div>
  );
}