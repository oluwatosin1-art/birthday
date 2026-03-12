import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaHeart, FaCamera, FaSun, FaCloud } from 'react-icons/fa';

const PhotoStory = ({ theme }) => {
  const { scrollYProgress } = useScroll();
  const x1 = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);

  // Your beautiful memories - ADD YOUR PHOTOS HERE!
  const memories = [
    {
      id: 1,
      src: '/images/photo6.jpeg',
      caption: "The day we met - magic began ✨",
      date: "Then",
      style: "rounded-tl-3xl rounded-br-3xl"
    },
    {
      id: 2,
      src: '/images/photo2.jpeg',
      caption: "Laughing until we cry 😂 This day was so FUN",
      date: "Always",
      style: "rounded-tr-3xl rounded-bl-3xl"
    },
    {
      id: 3,
      src: '/images/photo3.jpeg',
      caption: "Supporting each other's dreams 💫",
      date: "Forever",
      style: "rounded-tl-3xl rounded-br-3xl"
    },
    {
      id: 4,
      src: '/images/photo4.jpeg',
      caption: "Making ordinary days extraordinary 🌟",
      date: "Every day",
      style: "rounded-tr-3xl rounded-bl-3xl"
    },
  ];

  return (
    <section className="py-20 px-4 relative">
      <motion.div 
        style={{ opacity }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-dancing text-pink-600 mb-2">
          Our Story in Pictures
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-pink-300 to-purple-300 mx-auto rounded-full" />
      </motion.div>

      <div className="relative max-w-6xl mx-auto">
        {/* Decorative elements */}
        <motion.div 
          style={{ x: x1 }}
          className="absolute top-20 left-0 text-pink-300/30 text-6xl"
        >
          <FaSun />
        </motion.div>
        <motion.div 
          style={{ x: x2 }}
          className="absolute bottom-20 right-0 text-purple-300/30 text-6xl"
        >
          <FaCloud />
        </motion.div>

        {/* Photo grid with alternating layout */}
        <div className="space-y-12">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}
            >
              {/* Image container */}
              <div className="md:w-1/2">
                <div className={`relative group ${memory.style} overflow-hidden shadow-2xl`}>
                  <img
                    src={memory.src}
                    alt={memory.caption}
                    className="w-full h-[300px] md:h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.target.src = `https://images.unsplash.com/photo-${
                        [1524502395660, 1524501991186, 1524502395660, 1524501991186][index]
                      }?w=800&auto=format`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Floating hearts on hover */}
                  <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <FaHeart className="text-white text-2xl" />
                  </motion.div>
                </div>
              </div>

              {/* Caption */}
              <div className="md:w-1/2 text-center md:text-left">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <p className="text-pink-500 font-dancing text-2xl mb-2">
                    {memory.date}
                  </p>
                  <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
                    {memory.caption}
                  </p>
                  
                  {/* Decorative line */}
                  <div className={`w-20 h-0.5 bg-gradient-to-r from-pink-400 to-purple-400 mt-4 ${
                    index % 2 === 0 ? 'md:mx-0 mx-auto' : 'md:ml-auto mx-auto'
                  }`} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoStory;