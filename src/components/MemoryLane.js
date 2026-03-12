import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaHeart, 
  FaStar, 
  FaCamera, 
  FaMusic, 
  FaCoffee,
  FaMoon,
  FaSun,
  FaFeather
} from 'react-icons/fa';

const MemoryLane = ({ theme }) => {
  const memories = [
    {
      year: "2024",
      title: "Another Year Closer",
      description: "Every year with you is more beautiful than the last. Watching you grow and shine makes me so proud.",
      icon: <FaStar />,
      color: "from-yellow-300 to-amber-300"
    },
    {
      year: "2023",
      title: "Midnight Adventures",
      description: "Those spontaneous late-night drives, singing our hearts out. You make every moment an adventure.",
      icon: <FaMoon />,
      color: "from-indigo-300 to-purple-300"
    },
    {
      year: "2022",
      title: "Sunset Chasers",
      description: "We chased so many sunsets, but none as beautiful as the light you bring into my life.",
      icon: <FaSun />,
      color: "from-orange-300 to-pink-300"
    },
    {
      year: "2021",
      title: "Tea & Conversations",
      description: "Countless tea dates where we solved all of life's problems, one sip at a time.",
      icon: <FaCoffee />,
      color: "from-amber-300 to-brown-300"
    },
    {
      year: "2020",
      title: "Through Thick & Thin",
      description: "When the world was uncertain, your friendship was my constant. Thank you for being my rock.",
      icon: <FaHeart />,
      color: "from-red-300 to-pink-300"
    }
  ];

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Decorative feathers */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-200/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 30 + 20}px`
          }}
          animate={{
            y: [0, -100, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 20 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 5
          }}
        >
          <FaFeather />
        </motion.div>
      ))}

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-dancing text-pink-600 mb-2">
            Walking Down Memory Lane
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-300 to-purple-300 mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-pink-300 via-purple-300 to-pink-300 rounded-full" />

          {memories.map((memory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`flex items-center mb-12 ${
                index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
              }`}
            >
              {/* Memory card */}
              <div className="w-5/12">
                <div className={`bg-gradient-to-br ${memory.color} p-6 rounded-3xl shadow-xl transform hover:scale-105 transition-transform duration-300`}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-white text-2xl">{memory.icon}</span>
                    <span className="text-white font-bold text-xl">{memory.year}</span>
                  </div>
                  <h3 className="text-white font-dancing text-2xl mb-2">{memory.title}</h3>
                  <p className="text-white/90">{memory.description}</p>
                </div>
              </div>

              {/* Timeline dot */}
              <div className="w-2/12 flex justify-center">
                <motion.div
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className={`w-4 h-4 rounded-full bg-gradient-to-r ${memory.color} ring-4 ring-white shadow-lg`}
                />
              </div>

              {/* Empty space */}
              <div className="w-5/12" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemoryLane;