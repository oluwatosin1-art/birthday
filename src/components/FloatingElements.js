import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaStar, FaFeather, FaGem } from 'react-icons/fa';

const FloatingElements = ({ theme }) => {
  const elements = [
    { Icon: FaHeart, size: 20, color: 'text-pink-300/30' },
    { Icon: FaStar, size: 24, color: 'text-yellow-300/30' },
    { Icon: FaFeather, size: 28, color: 'text-purple-300/30' },
    { Icon: FaGem, size: 22, color: 'text-blue-300/30' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {[...Array(30)].map((_, i) => {
        const element = elements[i % elements.length];
        const randomX = Math.random() * 100;
        const randomY = Math.random() * 100;
        const duration = 20 + Math.random() * 20;
        const delay = Math.random() * 10;

        return (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${randomX}%`,
              top: `${randomY}%`,
            }}
            animate={{
              y: [0, -100, -200, -100, 0],
              x: [0, 50, -50, 25, 0],
              rotate: [0, 180, 360],
              opacity: [0, 0.5, 0.3, 0.5, 0],
            }}
            transition={{
              duration: duration,
              delay: delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <element.Icon className={`${element.color}`} size={element.size} />
          </motion.div>
        );
      })}
    </div>
  );
};

export default FloatingElements;