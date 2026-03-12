import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaEnvelope, FaEnvelopeOpen, FaFeather } from 'react-icons/fa';

const LetterSection = ({ bestie, theme }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-20 px-4 relative bg-gradient-to-b from-white/50 to-pink-50/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-dancing text-pink-600 mb-2">
            A Letter Just for You
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-300 to-purple-300 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative cursor-pointer perspective-1000"
          onClick={() => setIsOpen(!isOpen)}
        >
          {/* Envelope */}
          <motion.div
            animate={{ rotateX: isOpen ? 180 : 0 }}
            transition={{ duration: 0.8 }}
            className="relative bg-gradient-to-br from-pink-200 to-pink-100 p-8 rounded-2xl shadow-2xl border-8 border-white/50"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Envelope flap */}
            <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-pink-300 to-pink-200 rounded-t-2xl" />
            
            {/* Decorative heart */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <FaHeart className="text-pink-400 text-4xl" />
            </div>

            {/* Envelope text */}
            <p className="text-center text-pink-600 font-dancing text-xl">
              {isOpen ? "✨ My Heart to Yours ✨" : "💌 Click to Open 💌"}
            </p>
          </motion.div>

          {/* Letter inside */}
          <motion.div
            initial={{ y: 0, opacity: 0 }}
            animate={{ 
              y: isOpen ? -200 : 0,
              opacity: isOpen ? 1 : 0,
              rotateX: isOpen ? 0 : -90
            }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute top-0 left-0 right-0 bg-white rounded-2xl p-8 shadow-2xl border-2 border-pink-200"
            style={{ transformOrigin: 'top' }}
          >
            {/* Feather decoration */}
            <FaFeather className="absolute top-4 right-4 text-pink-300 text-3xl rotate-12" />
            
            <div className="max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
              <p className="font-dancing text-3xl text-pink-500 mb-4">
                My Dearest {bestie.name},
              </p>
              
              <div className="space-y-4 text-gray-600">
                <p>
                  On this beautiful day, I find myself thinking about how lucky I am 
                  to have you in my life. You're not just a friend – you're the sister 
                  I chose, my confidante, my partner in crime, and the person who 
                  makes every moment magical.
                </p>
                
                <p>
                  Remember all those late-night talks, the uncontrollable laughter, 
                  the tears we've shared, and the dreams we've built together? 
                  Every single moment with you is a treasure I hold dear to my heart.
                </p>
                
                <p>
                  You have a way of making ordinary days extraordinary, of finding 
                  beauty in the simplest things, and of loving so unconditionally. 
                  The world is brighter because you're in it, and my world is 
                  infinitely better because you're in my life.
                </p>
                
                <p>
                  Today, on your birthday, I want you to know how truly special you are. 
                  May your day be filled with as much joy as you've given me, as much 
                  laughter as we've shared, and as much love as you deserve.
                </p>
                
                <p className="font-dancing text-2xl text-pink-500 mt-6">
                  Forever and always,
                  <br />
                  {bestie.yourName} 💕
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Hint text */}
        {!isOpen && (
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-center text-pink-400 mt-4"
          >
            Tap the envelope to read your letter ✨
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default LetterSection;