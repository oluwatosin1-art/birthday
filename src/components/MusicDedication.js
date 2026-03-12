import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaPlay, 
  FaPause, 
  FaVolumeUp,
  FaHeart,
  FaMusic
} from 'react-icons/fa';

const MusicPlayer = ({ isPlaying, setIsPlaying, theme }) => {
  const audioRef = useRef(null);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  const [isLoved, setIsLoved] = useState(false);

  // Just one song - the birthday song!
  const birthdaySong = {
    title: "Happy Birthday To You",
    artist: "For My Dearest Bestie 💕",
    src: "/music/birthday_song.mp3",
    cover: "🎂",
    message: "This song is just for you..."
  };

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const progress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(progress);
    }
  };

  const handleProgressClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const percentage = x / width;
    
    if (audioRef.current) {
      audioRef.current.currentTime = percentage * audioRef.current.duration;
    }
  };

  const handleLove = () => {
    setIsLoved(!isLoved);
    // Optional: Show a little message when she loves the song
    if (!isLoved) {
      alert("💖 She loves this song! 💖");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-md mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-dancing text-pink-600 text-center mb-6">
        A Song Just For You 🎵
      </h2>
      
      {/* Hidden Audio Element - with loop attribute! */}
      <audio
        ref={audioRef}
        src={birthdaySong.src}
        onTimeUpdate={handleTimeUpdate}
        loop={true}  // ← THIS MAKES IT PLAY NON-STOP!
      />

      {/* Main Player - Beautiful and feminine */}
      <div className="relative bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl p-8 shadow-2xl border-4 border-white/50">
        
        {/* Decorative elements */}
        <div className="absolute -top-3 -right-3 w-20 h-20 bg-pink-200 rounded-full opacity-50 blur-xl" />
        <div className="absolute -bottom-3 -left-3 w-20 h-20 bg-purple-200 rounded-full opacity-50 blur-xl" />
        
        {/* Album Art with rotating animation when playing */}
        <div className="flex flex-col items-center mb-8">
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 20, repeat: isPlaying ? Infinity : 0, ease: "linear" }}
            className="relative w-32 h-32 md:w-40 md:h-40 mb-4"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full blur-lg opacity-70" />
            <div className="relative w-full h-full bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-5xl shadow-xl border-4 border-white">
              {birthdaySong.cover}
            </div>
          </motion.div>
          
          {/* Song info */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-pink-800 mb-1">
              {birthdaySong.title}
            </h3>
            <p className="text-pink-600 font-dancing text-lg">
              {birthdaySong.artist}
            </p>
            <p className="text-sm text-purple-500 mt-2 italic">
              {birthdaySong.message}
            </p>
            {/* Added a little looping indicator */}
            <div className="flex items-center justify-center gap-1 mt-2">
              <span className="text-xs text-pink-400">∞</span>
              <span className="text-xs text-pink-400">playing on repeat</span>
              <span className="text-xs text-pink-400">∞</span>
            </div>
          </motion.div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div 
            className="h-2 bg-pink-200 rounded-full cursor-pointer overflow-hidden"
            onClick={handleProgressClick}
          >
            <motion.div 
              className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mb-6">
          {/* Play/Pause Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
          >
            {isPlaying ? 
              <FaPause className="text-white text-2xl" /> : 
              <FaPlay className="text-white text-2xl ml-1" />
            }
          </motion.button>

          {/* Love Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLove}
            className="group relative"
          >
            <FaHeart 
              className={`text-3xl transition-all ${
                isLoved 
                  ? 'text-pink-500 fill-current' 
                  : 'text-pink-300 hover:text-pink-400'
              }`} 
            />
            {isLoved && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 text-xs bg-pink-500 text-white rounded-full w-5 h-5 flex items-center justify-center"
              >
                💕
              </motion.span>
            )}
          </motion.button>
        </div>

        {/* Volume Control */}
        <div className="flex items-center gap-3 bg-white/30 backdrop-blur-sm rounded-full px-4 py-2">
          <FaVolumeUp className="text-pink-500" size={18} />
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-pink-200 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #ec4899 0%, #ec4899 ${volume * 100}%, #fbcfe8 ${volume * 100}%, #fbcfe8 100%)`
            }}
          />
        </div>

        {/* Removed the "song ends" message since it loops now */}
      </div>

      {/* Decorative note */}
      <p className="text-center text-pink-400 text-sm mt-4 italic">
        Made with 💕 especially for you • playing on repeat ∞
      </p>
    </motion.div>
  );
};

export default MusicPlayer;