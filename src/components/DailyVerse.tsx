'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function DailyVerse() {
  const [verse, setVerse] = useState('');

  useEffect(() => {
    const verses = [
      'john 3:16',
      'psalm 23:1',
      'romans 8:28',
      'philippians 4:13',
      'isaiah 41:10',
    ];
    const randomVerse = verses[Math.floor(Math.random() * verses.length)];

    fetch(`https://bible-api.com/${encodeURIComponent(randomVerse)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.text && data?.reference) {
          setVerse(`${data.reference}: "${data.text.trim()}"`);
        } else {
          setVerse('Unable to load verse. Please try again later.');
        }
      })
      .catch(() => {
        setVerse('Failed to fetch verse.');
      });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.03 },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.02 },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="group relative overflow-hidden text-white text-center mt-4 text-lg italic max-w-3xl mx-auto px-4 leading-relaxed bg-white bg-opacity-10 rounded-md py-6">
      {/* Shimmer overlay */}
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-full transition-transform duration-1000 ease-in-out z-0" />
  
      {verse ? (
        <motion.div
          className="flex flex-wrap justify-center gap-x-2 gap-y-1 relative z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {verse.split(' ').map((word, wIdx) => (
            <motion.span
              key={wIdx}
              className="inline-flex"
              variants={wordVariants}
            >
              {word.split('').map((char, cIdx) => (
                <motion.span
                  key={cIdx}
                  variants={letterVariants}
                  className="px-0.5"
                >
                  {char}
                </motion.span>
              ))}
              <span>&nbsp;</span>
            </motion.span>
          ))}
        </motion.div>
      ) : (
        <p className="relative z-10">Loading verse...</p>
      )}
    </div>
  );
  
}
