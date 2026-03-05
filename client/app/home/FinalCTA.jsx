'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function FinalCTA() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-20 relative overflow-hidden min-h-[92vh] flex items-center">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-[#0c1222] to-slate-900"></div>
      
      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(148,163,184,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.5) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }}></div>

      {/* Animated Gradient Orbs */}
      <motion.div
        className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-blue-500/[0.07] rounded-full blur-3xl"
        animate={{ x: [0, 80, 0], y: [0, -40, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-indigo-500/[0.07] rounded-full blur-3xl"
        animate={{ x: [0, -60, 0], y: [0, 50, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-500/[0.04] rounded-full blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.04, 0.08, 0.04] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Top & Bottom Lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-400/15 to-transparent"></div>

      {/* Orbiting Ring */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <motion.div
          className="w-[700px] h-[700px] rounded-full border border-slate-700/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-blue-400/40 rounded-full"></div>
        </motion.div>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <motion.div
          className="w-[500px] h-[500px] rounded-full border border-slate-700/10"
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 bg-indigo-400/30 rounded-full"></div>
        </motion.div>
      </div>

      {/* Floating Particles */}
      {[
        { top: '8%', left: '10%', size: 2.5, color: 'bg-blue-400/30', dur: 6, delay: 0 },
        { top: '15%', right: '12%', size: 2, color: 'bg-indigo-400/25', dur: 5, delay: 1 },
        { top: '75%', left: '8%', size: 1.5, color: 'bg-blue-300/20', dur: 7, delay: 2 },
        { top: '85%', right: '18%', size: 2, color: 'bg-purple-400/20', dur: 4.5, delay: 0.5 },
        { top: '45%', left: '5%', size: 1, color: 'bg-blue-400/15', dur: 8, delay: 3 },
        { top: '35%', right: '8%', size: 1.5, color: 'bg-indigo-300/20', dur: 5.5, delay: 1.5 },
        { top: '60%', right: '35%', size: 1, color: 'bg-blue-400/10', dur: 6.5, delay: 2.5 },
        { top: '20%', left: '30%', size: 1, color: 'bg-purple-300/15', dur: 9, delay: 4 },
      ].map((p, i) => (
        <motion.div
          key={i}
          className={`absolute ${p.color} rounded-full`}
          style={{ top: p.top, right: p.right, left: p.left, width: `${p.size * 4}px`, height: `${p.size * 4}px` }}
          animate={{
            opacity: [0.15, 0.8, 0.15],
            scale: [1, 1.6, 1],
            y: [0, -20, 0],
            x: [0, i % 2 === 0 ? 10 : -10, 0],
          }}
          transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
        />
      ))}

      {/* Shooting Star */}
      <motion.div
        className="absolute h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent"
        style={{ top: '20%', left: '-10%', width: '120px' }}
        animate={{ x: ['0vw', '120vw'], opacity: [0, 1, 0] }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 8, ease: 'easeIn' }}
      />
      <motion.div
        className="absolute h-px bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent"
        style={{ top: '65%', left: '-10%', width: '80px' }}
        animate={{ x: ['0vw', '120vw'], opacity: [0, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 12, ease: 'easeIn', delay: 5 }}
      />

      {/* Main Content — Split */}
      <div className="max-w-6xl mx-auto relative z-10 grid lg:grid-cols-[1.1fr_0.9fr] items-center gap-12">
        <div className="text-center flex flex-col items-center">
        <motion.div 
          className="flex items-center gap-4 justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <motion.div 
            className="w-12 h-px bg-blue-400/60"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ originX: 1 }}
          />
          <span className="text-sm font-semibold tracking-[0.25em] uppercase text-blue-400/80">Let&apos;s Connect</span>
          <motion.div 
            className="w-12 h-px bg-blue-400/60"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ originX: 0 }}
          />
        </motion.div>
        
        <motion.h2 
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-white leading-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Let&apos;s Build Something{' '}
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Together</span>
        </motion.h2>
        
        <motion.p 
          className="text-base md:text-lg text-slate-400 leading-relaxed max-w-xl mx-auto"
          style={{ marginBottom: '3rem' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          Have a project in mind? Let&apos;s discuss how we can create something amazing
          with security and scalability at its core.
        </motion.p>
        
        <motion.div 
          className="flex flex-wrap gap-9 justify-center items-center w-full"
          style={{ marginTop: '1.5rem', marginBottom: '4rem' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <Link
            href="/contact"
            className="group whitespace-nowrap px-10 py-4.5 bg-white text-slate-900 rounded-full font-semibold text-base tracking-wide hover:bg-slate-50 transition-all duration-300 shadow-md shadow-black/10 hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-3.5 min-w-[190px] justify-center"
          >
            Get In Touch
            <svg className="w-5 h-5 shrink-0 group-hover:translate-x-0.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <Link
            href="/writings"
            className="group whitespace-nowrap px-10 py-4.5 text-slate-400 rounded-full font-semibold text-base tracking-wide hover:text-white transition-all duration-300 border border-slate-600/50 hover:border-slate-400/60 hover:-translate-y-0.5 flex items-center gap-3.5 min-w-[190px] justify-center"
          >
            Read My Blog
            <svg className="w-5 h-5 shrink-0 group-hover:translate-x-0.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </motion.div>

        {/* Terminal Card — Below, Centered */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="max-w-lg mx-auto"
          style={{ marginTop: '4.5rem' }}
        >
          <div className="app-card-dark app-card-dark-hover backdrop-blur-md p-7 md:p-9 transition-all duration-500">
            {/* Terminal Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-700/30">
              <div className="flex items-center gap-2.5">
                <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400/80"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-400/80"></div>
              </div>
              <span className="text-slate-500 text-xs font-mono tracking-wider">collaboration.sh</span>
            </div>

            {/* Terminal Content */}
            <div className="space-y-5 font-mono text-sm text-left">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.7 }}
              >
                <span className="text-emerald-400">➜ </span>
                <span className="text-blue-400">init</span>
                <span className="text-slate-300"> new-project --secure</span>
              </motion.div>
              
              <div className="pl-4 space-y-3">
                {[
                  { text: 'Security architecture configured', delay: 0.9 },
                  { text: 'Full-stack environment ready', delay: 1.05 },
                  { text: 'Testing pipeline active', delay: 1.2 },
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: item.delay }}
                  >
                    <span className="text-emerald-400 text-xs">✓</span>
                    <span className="text-slate-400">{item.text}</span>
                  </motion.div>
                ))}
                
                <motion.div 
                  className="flex items-center gap-3"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 1.35 }}
                >
                  <motion.span 
                    className="text-blue-400 text-xs"
                    animate={{ opacity: [1, 0.2, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    ◆
                  </motion.span>
                  <span className="text-slate-300">Awaiting collaboration</span>
                  <motion.span
                    className="text-slate-500"
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    ...
                  </motion.span>
                </motion.div>
              </div>
              
              <motion.div 
                className="pt-3 mt-1 border-t border-slate-700/30 flex items-center justify-between"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 1.5 }}
              >
                <div>
                  <span className="text-slate-500">status: </span>
                  <span className="text-emerald-400 font-semibold">Ready to build</span>
                </div>
                <motion.div 
                  className="w-2 h-2 rounded-full bg-emerald-400"
                  animate={{ opacity: [0.5, 1, 0.5], boxShadow: ['0 0 0px rgba(52,211,153,0)', '0 0 10px rgba(52,211,153,0.6)', '0 0 0px rgba(52,211,153,0)'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative w-full max-w-xl mx-auto"
        >
          <div className="absolute -inset-6 bg-blue-500/10 blur-3xl rounded-full"></div>
          <motion.div
            className="relative app-card-dark app-card-dark-hover p-10 backdrop-blur-md"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="flex items-center justify-between mb-6">
              <span className="text-slate-400 text-xs font-mono tracking-wider">LIVE STATUS</span>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-emerald-300 text-xs font-semibold">ONLINE</span>
              </div>
            </div>

            <div className="space-y-5">
              <div className="app-card-dark p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-300 text-sm font-semibold">Response Time</span>
                  <span className="text-blue-300 text-xs font-mono">120ms</span>
                </div>
                <div className="h-1.5 bg-slate-700/60 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-400 to-indigo-400"
                    animate={{ width: ['35%', '65%', '45%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
              </div>

              <div className="app-card-dark p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-300 text-sm font-semibold">Security Checks</span>
                  <span className="text-emerald-300 text-xs font-mono">98%</span>
                </div>
                <div className="h-1.5 bg-slate-700/60 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-emerald-400 to-teal-400"
                    animate={{ width: ['70%', '90%', '80%'] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
              </div>

              <div className="app-card-dark p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-300 text-sm font-semibold">Deploy Queue</span>
                  <span className="text-slate-400 text-xs font-mono">2 pending</span>
                </div>
                <div className="flex items-center gap-2">
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <motion.span
                      key={i}
                      className="h-1.5 w-4 rounded-full bg-slate-700"
                      animate={{ opacity: [0.35, 1, 0.35] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.15 }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-700/40 flex items-center justify-between">
              <span className="text-xs text-slate-400">Next slot</span>
              <span className="text-xs text-blue-300 font-mono">48 hours</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}