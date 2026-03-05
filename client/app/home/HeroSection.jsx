'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function HeroSection() {
  const texts = [
    'Build secure, scalable web apps with modern tech.',
    'Passionate about building secure, user-focused solutions.'
  ];

  const textStyles = [
    { color: '#236adb', opacity: 0.85 },
    { color: '#236adb', opacity: 0.7 }
  ];

  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(50);

  const activeTextIndex = loopNum % texts.length;

  useEffect(() => {
    const handleTyping = () => {
      const currentText = texts[loopNum % texts.length];
      
      if (!isDeleting) {
        setDisplayText(currentText.substring(0, displayText.length + 1));
        setTypingSpeed(50);

        if (displayText === currentText) {
          setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setDisplayText(currentText.substring(0, displayText.length - 1));
        setTypingSpeed(30);

        if (displayText === '') {
          setIsDeleting(false);
          setLoopNum(loopNum + 1);
          return;
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayText, isDeleting, loopNum, typingSpeed]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }
    }
  };

  const quoteVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { 
        duration: 0.8, 
        ease: "easeOut",
        delay: 0.5
      }
    }
  };

  const heroSymbols = [
    { symbol: '</>', className: 'top-[10%] left-[5%] text-5xl text-sky-200/40', y: 10, x: 4, rotate: 5, duration: 7.2, delay: 0.2 },
    { symbol: '{ }', className: 'top-[18%] left-[14%] text-5xl text-sky-200/35', y: 8, x: -3, rotate: -4, duration: 8.1, delay: 0.7 },
    { symbol: '%', className: 'top-[12%] right-[9%] text-4xl text-sky-200/35', y: 9, x: 5, rotate: 6, duration: 7.8, delay: 0.4 },
    { symbol: '*', className: 'top-[28%] right-[17%] text-5xl text-sky-200/35', y: 11, x: -4, rotate: -5, duration: 8.6, delay: 0.9 },
    { symbol: '$', className: 'top-[22%] right-[22%] text-4xl text-sky-200/30', y: 9, x: 3, rotate: 4, duration: 7.6, delay: 0.55 },
    { symbol: '</>', className: 'top-[24%] left-[26%] text-4xl text-sky-200/30', y: 8, x: 3, rotate: 4, duration: 7.7, delay: 0.3 },
    { symbol: '{ }', className: 'top-[8%] right-[28%] text-4xl text-sky-200/30', y: 9, x: -3, rotate: -4, duration: 8.2, delay: 1.0 },
    { symbol: '</>', className: 'top-[44%] left-[7%] text-4xl text-sky-200/30', y: 8, x: 3, rotate: 4, duration: 7.4, delay: 1.1 },
    { symbol: '{ }', className: 'top-[56%] left-[16%] text-5xl text-sky-200/30', y: 10, x: -4, rotate: -6, duration: 8.3, delay: 0.5 },
    { symbol: '%', className: 'top-[40%] left-[22%] text-4xl text-sky-200/30', y: 8, x: 4, rotate: 5, duration: 7.5, delay: 1.2 },
    { symbol: '%', className: 'top-[52%] right-[8%] text-5xl text-sky-200/35', y: 9, x: 4, rotate: 5, duration: 7.9, delay: 1.3 },
    { symbol: '*', className: 'bottom-[30%] right-[18%] text-4xl text-sky-200/30', y: 10, x: -3, rotate: -4, duration: 8.5, delay: 0.6 },
    { symbol: '$', className: 'bottom-[24%] left-[20%] text-4xl text-sky-200/30', y: 8, x: -3, rotate: -4, duration: 8.1, delay: 1.25 },
    { symbol: '</>', className: 'bottom-[36%] left-[26%] text-4xl text-sky-200/30', y: 9, x: 3, rotate: 4, duration: 7.9, delay: 0.9 },
    { symbol: '{ }', className: 'bottom-[28%] right-[30%] text-5xl text-sky-200/30', y: 10, x: -4, rotate: -5, duration: 8.4, delay: 1.4 },
    { symbol: '</>', className: 'bottom-[16%] left-[9%] text-5xl text-sky-200/30', y: 8, x: 4, rotate: 5, duration: 7.6, delay: 1.5 },
    { symbol: '{ }', className: 'bottom-[8%] right-[12%] text-4xl text-sky-200/30', y: 9, x: -4, rotate: -5, duration: 8.8, delay: 0.8 },
    { symbol: '%', className: 'bottom-[10%] left-[30%] text-4xl text-sky-200/30', y: 8, x: 3, rotate: 4, duration: 7.3, delay: 1.6 },
    { symbol: '*', className: 'top-[66%] right-[28%] text-4xl text-sky-200/30', y: 10, x: -3, rotate: -4, duration: 8.7, delay: 1.1 },
  ];

  return (
    <section className="min-h-screen flex items-center relative overflow-hidden pt-20">
      {/* Coding symbols background */}
      <div className="absolute inset-0 pointer-events-none hidden md:block" aria-hidden="true">
        {heroSymbols.map((item, index) => (
          <motion.div
            key={`${item.symbol}-${index}`}
            className={`absolute font-mono leading-none select-none ${item.className}`}
            animate={{
              y: [0, -item.y, 0],
              x: [0, item.x, 0],
              rotate: [0, item.rotate, 0],
            }}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: item.delay,
            }}
          >
            {item.symbol}
          </motion.div>
        ))}
      </div>

      <div className="w-full max-w-7xl mx-auto relative z-10" style={{ paddingLeft: '120px', paddingRight: '0px' }}>
        <div className="grid lg:grid-cols-[0.95fr_1.05fr] items-center gap-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 
              variants={itemVariants}
              className="text-5xl sm:text-6xl md:text-7xl font-bold mb-7 leading-tight text-slate-900"
            >
              <span className="text-slate-800">Hi, I&apos;m </span>
              <span className="text-blue-500 whitespace-nowrap">Sanyam Rudola</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-xl sm:text-2xl text-slate-600 mb-7 font-medium"
            >
              Full-Stack Developer & Cybersecurity Enthusiast
            </motion.p>

            <motion.div 
              variants={quoteVariants}
              initial="hidden"
              animate="visible"
              className="text-lg max-w-2xl mb-7 leading-relaxed font-medium min-h-[80px]"
              style={{ fontStyle: ' normal', ...textStyles[activeTextIndex] }}
            >
              {displayText}
              <span className="animate-pulse">|</span>
            </motion.div>
          </motion.div>

          <div className="relative hidden lg:block group/card" style={{ marginLeft: '40px', marginRight: '-100px', transform: 'translateX(60px)' }}>
            {/* Glow layer behind the card */}
            <div
              className="absolute inset-0 rounded-3xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-700 blur-2xl pointer-events-none"
              style={{ background: 'radial-gradient(circle at 50% 50%, rgba(148,163,184,0.15) 0%, rgba(100,116,139,0.08) 40%, transparent 70%)', transform: 'scale(1.15)' }}
            ></div>
            
            {/* Orbiting ring */}
            <motion.div
              className="absolute inset-0 rounded-full border border-slate-300/15"
              style={{ transform: 'scale(1.3)' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <motion.div 
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-slate-400/40"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>

            <motion.div
              className="relative w-full max-w-lg ml-auto cursor-pointer"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              whileHover={{ scale: 1.03, y: -4, rotateY: 5 }}
              style={{ perspective: '1000px' }}
            >
              <motion.div
                className="relative h-[380px] rounded-3xl bg-gradient-to-br from-slate-100/35 via-slate-100/32 to-slate-50/30 backdrop-blur-2xl border border-slate-300/25 overflow-hidden group-hover/card:border-slate-400/30 transition-all duration-500"
                style={{ boxShadow: '0 25px 60px -15px rgba(71, 85, 105, 0.08), 0 8px 24px -8px rgba(0, 0, 0, 0.04)', transition: 'box-shadow 0.5s ease, border-color 0.5s ease' }}
                animate={{ 
                  y: [0, -6, 0],
                  rotateX: [0, 2, 0],
                  rotateY: [0, -1, 0]
                }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ boxShadow: '0 0 40px -5px rgba(99, 102, 241, 0.25), 0 0 80px -10px rgba(59, 130, 246, 0.15), 0 30px 70px -15px rgba(99, 102, 241, 0.2)' }}
              >
                {/* Shimmer overlay on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-200/30 to-transparent -translate-x-full"
                  whileHover={{ translateX: '100%' }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                />

                {/* Inner frame */}
                <div className="absolute inset-6 rounded-2xl border border-slate-200/40 bg-slate-50/15"></div>
                
                {/* Planetary elements - hidden astrology app reference */}
                {/* Sun */}
                <motion.div
                  className="absolute top-1/4 left-1/4 w-6 h-6 rounded-full"
                  style={{ 
                    background: 'radial-gradient(circle at 35% 35%, rgba(251, 191, 36, 0.3), rgba(245, 158, 11, 0.15))',
                    boxShadow: '0 0 15px rgba(251, 191, 36, 0.2)'
                  }}
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    rotate: { duration: 30, repeat: Infinity, ease: 'linear' },
                    scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
                  }}
                />
                
                {/* Moon */}
                <motion.div
                  className="absolute top-1/2 right-1/4 w-4 h-4 rounded-full"
                  style={{ 
                    background: 'radial-gradient(circle at 30% 30%, rgba(226, 232, 240, 0.4), rgba(203, 213, 225, 0.2))',
                    boxShadow: '0 0 10px rgba(226, 232, 240, 0.3)'
                  }}
                  animate={{ 
                    y: [0, -8, 0],
                    x: [0, 4, 0]
                  }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                />
                
                {/* Saturn with ring */}
                <motion.div
                  className="absolute bottom-1/3 right-1/3 w-8 h-8"
                  animate={{ 
                    rotate: [0, 360],
                    y: [0, -8, 0],
                    x: [0, 4, 0]
                  }}
                  transition={{ 
                    rotate: { duration: 25, repeat: Infinity, ease: 'linear' },
                    y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                    x: { duration: 8, repeat: Infinity, ease: 'easeInOut' }
                  }}
                >
                  <div className="absolute inset-0 rounded-full" style={{ 
                    background: 'radial-gradient(circle at 35% 35%, rgba(139, 92, 246, 0.4), rgba(124, 58, 237, 0.25))',
                    boxShadow: '0 0 12px rgba(139, 92, 246, 0.25)'
                  }} />
                  <div className="absolute top-1/2 left-1/2 w-12 h-2 rounded-full" style={{
                    background: 'linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.3), rgba(167, 139, 250, 0.4), rgba(139, 92, 246, 0.3), transparent)',
                    transform: 'translate(-50%, -50%) rotateZ(-20deg)',
                    boxShadow: '0 0 8px rgba(139, 92, 246, 0.2)'
                  }} />
                </motion.div>
                
                {/* Mars */}
                <motion.div
                  className="absolute bottom-1/4 right-1/3 w-3.5 h-3.5 rounded-full"
                  style={{ 
                    background: 'radial-gradient(circle at 35% 35%, rgba(239, 68, 68, 0.3), rgba(220, 38, 38, 0.15))'
                  }}
                  animate={{ 
                    scale: [1, 1.15, 1],
                    opacity: [0.3, 0.5, 0.3]
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                />
                
                {/* Jupiter */}
                <motion.div
                  className="absolute top-2/3 left-1/2 w-7 h-7 rounded-full"
                  style={{ 
                    background: 'radial-gradient(circle at 30% 30%, rgba(168, 85, 247, 0.25), rgba(147, 51, 234, 0.12))',
                    boxShadow: '0 0 12px rgba(168, 85, 247, 0.15)'
                  }}
                  animate={{ 
                    x: [0, 10, 0],
                    y: [0, -10, 0]
                  }}
                  transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                />
                
                {/* Tiny stars/planets */}
                <motion.div
                  className="absolute top-1/3 right-1/3 w-1.5 h-1.5 rounded-full bg-blue-300/30"
                  animate={{ opacity: [0.2, 0.6, 0.2] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute bottom-1/2 left-1/4 w-1 h-1 rounded-full bg-purple-300/25"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />
                
                {/* Decorative grid dots with staggered animation - Hidden DOB pattern */}
                {/* Pattern: 2-1-1-1 dots represent 21/11 */}
                <div className="absolute top-7 left-7 grid grid-cols-3 gap-1.5 opacity-30">
                  {[...Array(9)].map((_, i) => {
                    // Hidden pattern: indices 0,1 (2 dots), 3 (1 dot), 6 (1 dot), 8 (1 dot) = 21/11 pattern
                    const isPatternDot = [0, 1, 3, 6, 8].includes(i);
                    return (
                      <motion.div 
                        key={i} 
                        className={`w-1 h-1 rounded-full ${isPatternDot ? 'bg-blue-400' : 'bg-slate-400'}`}
                        animate={{ 
                          scale: [1, 1.4, 1],
                          opacity: isPatternDot ? [0.4, 0.8, 0.4] : [0.3, 0.7, 0.3]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: i * 0.15
                        }}
                      />
                    );
                  })}
                </div>

                {/* Top-right corner brackets with pulse */}
                <motion.div 
                  className="absolute top-5 right-5 w-5 h-5 border-t-2 border-r-2 border-blue-300/30 rounded-tr-md"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div 
                  className="absolute bottom-5 left-5 w-5 h-5 border-b-2 border-l-2 border-blue-300/30 rounded-bl-md"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                />

                {/* Accent circle - top right */}
                <motion.div
                  className="absolute top-10 right-10 h-28 w-28 rounded-full"
                  style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, rgba(147,197,253,0.14) 70%, transparent 100%)' }}
                  animate={{ y: [0, -10, 0], scale: [1, 1.05, 1], opacity: [0.6, 0.9, 0.6] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  whileHover={{ scale: 1.15, opacity: 1 }}
                />

                {/* Accent circle - bottom left */}
                <motion.div
                  className="absolute bottom-12 left-10 h-36 w-36 rounded-full"
                  style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.18) 0%, rgba(165,180,252,0.12) 60%, transparent 100%)' }}
                  animate={{ y: [0, 12, 0], scale: [1, 1.04, 1], opacity: [0.5, 0.85, 0.5] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  whileHover={{ scale: 1.12, opacity: 0.95 }}
                />

                {/* Small floating dots */}
                <motion.div
                  className="absolute top-1/2 right-16 h-3 w-3 rounded-full bg-blue-400/30"
                  animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute top-1/3 left-1/3 h-2 w-2 rounded-full bg-indigo-300/25"
                  animate={{ y: [0, 6, 0], x: [0, -3, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />
                <motion.div
                  className="absolute top-1/4 right-1/4 h-2.5 w-2.5 rounded-full bg-violet-400/35"
                  animate={{ y: [0, -10, 0], x: [0, 6, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                />
                <motion.div
                  className="absolute bottom-1/3 right-1/3 h-1.5 w-1.5 rounded-full bg-sky-400/30"
                  animate={{ y: [0, 8, 0], x: [0, -4, 0], opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                />
                
                {/* Rotating square */}
                <motion.div
                  className="absolute bottom-1/4 right-12 w-4 h-4 border border-blue-300/30"
                  animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                />
                
                {/* Pulsing hexagon */}
                <motion.div
                  className="absolute top-1/3 right-1/4 w-5 h-5"
                  style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                  animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                >
                  <div className="w-full h-full bg-indigo-400/40"></div>
                </motion.div>

                {/* Horizontal lines with animation - Line lengths encode 28, 61, 77 (coordinates) */}
                <div className="absolute left-10 top-14 space-y-3">
                  <motion.div 
                    className="h-px w-44 bg-gradient-to-r from-slate-300/70 to-transparent"
                    animate={{ width: ['176px', '190px', '176px'], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.div 
                    className="h-px w-32 bg-gradient-to-r from-slate-300/50 to-transparent"
                    animate={{ width: ['128px', '145px', '128px'], opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 6.1, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  />
                  <motion.div 
                    className="h-px w-20 bg-gradient-to-r from-slate-300/40 to-transparent"
                    animate={{ width: ['80px', '95px', '80px'], opacity: [0.4, 0.7, 0.4] }}
                    transition={{ duration: 7.7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  />
                </div>

                {/* Vertical accent line - right side with pulse */}
                <motion.div 
                  className="absolute right-10 top-1/3 w-px bg-gradient-to-b from-transparent via-blue-300/25 to-transparent"
                  animate={{ height: ['64px', '80px', '64px'], opacity: [0.25, 0.6, 0.25] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* Bottom accent bar */}
                <motion.div 
                  className="absolute bottom-6 left-6 right-6 h-px bg-gradient-to-r from-transparent via-blue-300/40 to-transparent"
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
                
                {/* Scanning line effect */}
                <motion.div
                  className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"
                  animate={{ top: ['20%', '80%', '20%'] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ filter: 'blur(1px)' }}
                />
                
                {/* Diagonal particle trail */}
                <motion.div
                  className="absolute w-1 h-16 bg-gradient-to-b from-blue-400/30 via-indigo-400/20 to-transparent"
                  style={{ top: '10%', left: '15%', transform: 'rotate(45deg)' }}
                  animate={{ 
                    y: [0, 300],
                    opacity: [0, 0.6, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeIn', repeatDelay: 3 }}
                />

                {/* Corner accent - status with hidden date */}
                <div className="absolute bottom-16 right-6 flex items-center gap-2.5 opacity-50">
                  <motion.div
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <div className="flex items-center gap-1.5">
                    <div className="text-[9px] font-mono text-slate-600 tracking-wider font-semibold">21.11</div>
                    <div className="text-[7px] font-mono text-slate-500">IN</div>
                  </div>
                </div>

                {/* Top-right coordinates */}
                <div className="absolute top-6 right-6 opacity-50 group-hover:opacity-75 transition-opacity duration-500">
                  <div className="text-[9px] font-mono text-slate-600 tracking-wide">28.6139°N, 77.2090°E</div>
                </div>
                
                {/* Place of birth */}
                <div className="absolute top-10 right-6 opacity-45 group-hover:opacity-70 transition-opacity duration-500">
                  <div className="text-[8px] font-mono text-blue-500 tracking-wide">NEW DELHI, INDIA</div>
                </div>
                
                {/* Hidden DOB reference - Port number */}
                <div className="absolute top-10 left-8 opacity-0 group-hover/card:opacity-55 transition-opacity duration-700">
                  <div className="text-[10px] font-mono text-blue-600 font-semibold tracking-wide">PORT:2111</div>
                </div>
                
                {/* Hidden year reference */}
                <div className="absolute bottom-10 left-8 opacity-0 group-hover/card:opacity-55 transition-opacity duration-700">
                  <div className="text-[10px] font-mono text-indigo-600 font-semibold tracking-wide">BUILD:2004</div>
                </div>
                
                {/* Hidden time reference - appears as system time */}
                <div className="absolute bottom-6 right-6 opacity-35 group-hover/card:opacity-60 transition-opacity duration-500">
                  <div className="text-[8px] font-mono text-slate-500 tracking-wider">INIT: 15:22</div>
                </div>
                
                {/* Corner glow particles */}
                <motion.div
                  className="absolute top-0 right-0 w-20 h-20 bg-blue-400/10 rounded-full blur-xl"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [0.1, 0.3, 0.1]
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-400/10 rounded-full blur-xl"
                  animate={{ 
                    scale: [1, 1.4, 1],
                    opacity: [0.1, 0.25, 0.1]
                  }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
