import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ReactConfetti from 'react-confetti';
import { 
  FaHeart, 
  FaMusic, 
  FaCamera, 
  FaStar,
  FaVolumeUp,
  FaVolumeMute,
  FaCloud,
  FaMoon,
  FaSun,
  FaSparkles
} from 'react-icons/fa';

// Import components
import HeroSection from './components/HeroSection';
import PhotoStory from './components/PhotoStory';
import LetterSection from './components/LetterSection';
import MusicDedication from './components/MusicDedication';
import MemoryLane from './components/MemoryLane';
import FloatingElements from './components/FloatingElements';
import BirthdayWishes from './components/BirthdayWishes';

function App() {
  const [showConfetti, setShowConfetti] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  
  // Bestie's details - UPDATE THESE!
  const bestie = {
    name: "IMISI", // Change to her name
    nickname: "Princess", // Her cute nickname
    birthday: "March 12", // Her birthday
    message: "To the girl who makes life magical, every day with you is a fairytale.",
    yourName: "GABRIEL",
    favoriteColor: "pink", // pink, purple, blue, etc.
    zodiac: "Pisces" // Her zodiac sign
  };

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    
    // Stop confetti after 8 seconds
    const timer = setTimeout(() => setShowConfetti(false), 8000);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  // Color scheme based on favorite color
  const colors = {
    pink: {
      primary: 'from-pink-400 to-rose-400',
      secondary: 'from-pink-300 to-rose-300',
      accent: 'pink-300',
      bg: 'from-pink-100 via-rose-100 to-purple-100'
    },
    purple: {
      primary: 'from-purple-400 to-violet-400',
      secondary: 'from-purple-300 to-violet-300',
      accent: 'purple-300',
      bg: 'from-purple-100 via-violet-100 to-pink-100'
    }
  };

  const theme = colors[bestie.favoriteColor] || colors.pink;

  return (
    <div className={`relative min-h-screen bg-gradient-to-br ${theme.bg} overflow-x-hidden`}>
      
      {/* Floating Background Music Control */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2 }}
        onClick={() => setIsPlaying(!isPlaying)}
        className="fixed bottom-6 right-6 z-50 bg-white/30 backdrop-blur-md p-4 rounded-full shadow-lg hover:scale-110 transition-all border border-white/50"
      >
        {isPlaying ? 
          <FaVolumeUp className="text-pink-500" size={24} /> : 
          <FaVolumeMute className="text-pink-500" size={24} />
        }
      </motion.button>

      {/* Confetti */}
      {showConfetti && (
        <ReactConfetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={300}
          colors={['#fbcfe8', '#f9a8d4', '#f472b6', '#ec4899', '#db2777']}
        />
      )}

      {/* Floating magical elements */}
      <FloatingElements theme={theme} />

      {/* Main flowing content */}
      <div className="relative z-10">
        
        {/* Hero Section - First thing she sees */}
        <HeroSection bestie={bestie} theme={theme} />

        {/* Photo Story - Memories that play like a movie */}
        <PhotoStory theme={theme} />

        {/* A personal letter just for her */}
        <LetterSection bestie={bestie} theme={theme} />

        {/* Music dedicated to her */}
        <MusicDedication 
          isPlaying={isPlaying} 
          setIsPlaying={setIsPlaying} 
          theme={theme} 
        />

        {/* Memory Lane - Beautiful timeline */}
        <MemoryLane theme={theme} />

        {/* Birthday wishes from friends */}
        <BirthdayWishes bestieName={bestie.name} theme={theme} />

        {/* Closing message */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center py-20 px-4"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="inline-block"
          >
            <FaHeart className="text-pink-400 text-6xl mx-auto mb-4" />
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold text-pink-800 mb-4">
            Forever Grateful for You
          </h2>
          <p className="text-lg text-pink-600 max-w-md mx-auto">
            You're not just my best friend, you're my sister, my confidante, 
            and the person who makes every day brighter.
          </p>
          <p className="text-xl text-purple-600 mt-8 font-dancing">
            With all my love,<br />
            {bestie.yourName} 💕
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default App;