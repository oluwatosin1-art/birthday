import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CountdownTimer = ({ birthday }) => {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(birthday) - +new Date();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [birthday]);

  const isBirthday = timeLeft.days === 0 && 
                     timeLeft.hours === 0 && 
                     timeLeft.minutes === 0 && 
                     timeLeft.seconds === 0;

  const timeComponents = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds }
  ];

  return (
    <div className="text-center">
      {isBirthday ? (
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="text-4xl font-bold text-yellow-300"
        >
          🎉 IT'S BIRTHDAY TIME! 🎉
        </motion.div>
      ) : (
        <>
          <p className="text-white/80 mb-4">Countdown to the big day!</p>
          <div className="flex justify-center gap-4">
            {timeComponents.map(({ label, value }) => (
              <motion.div
                key={label}
                whileHover={{ scale: 1.1 }}
                className="glass-morphism rounded-lg p-3 min-w-[100px]"
              >
                <div className="text-3xl font-bold text-white">{value}</div>
                <div className="text-sm text-pink-300">{label}</div>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default CountdownTimer;