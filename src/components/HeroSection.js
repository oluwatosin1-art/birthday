import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
// FIXED: Using correct icon names from react-icons/fa
import { FaHeart, FaStar, FaFeather } from 'react-icons/fa';

const HeroSection = ({ bestie, theme }) => {
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    // Create sparkle effect
    const newSparkles = [];
    for (let i = 0; i < 20; i++) {
      newSparkles.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 5,
        size: Math.random() * 20 + 10
      });
    }
    setSparkles(newSparkles);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Sparkles background - using FaStar instead of FaSparkles */}
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          className="absolute pointer-events-none"
          style={{
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            delay: sparkle.delay,
            repeat: Infinity,
            repeatType: "loop",
          }}
        >
          <FaStar 
            className="text-pink-300/30" 
            style={{ fontSize: sparkle.size }} 
          />
        </motion.div>
      ))}

      <div className="text-center z-10 px-4">
        {/* Floating hearts */}
        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="mb-8"
        >
          <FaHeart className="text-pink-400 text-7xl mx-auto" />
        </motion.div>

        {/* Main message */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-5xl md:text-7xl font-bold mb-4"
        >
          <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Happy Birthday
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <h2 className="text-4xl md:text-6xl font-dancing text-pink-600 mb-4">
            {bestie.name} 
            {bestie.nickname && <span className="text-2xl ml-2">✨ {bestie.nickname}</span>}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="space-y-4"
        >
          <p className="text-xl text-purple-600 max-w-md mx-auto">
            {bestie.message}
          </p>
          
          {/* Zodiac sign */}
          {bestie.zodiac && (
            <div className="inline-block bg-white/30 backdrop-blur-sm px-6 py-2 rounded-full">
              <span className="text-pink-500">♓ {bestie.zodiac} Princess</span>
            </div>
          )}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="text-pink-400 text-sm">Scroll down for magic ✨</div>
          <div className="w-6 h-10 border-2 border-pink-300 rounded-full mx-auto mt-2">
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-2 h-2 bg-pink-400 rounded-full mx-auto mt-2"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;