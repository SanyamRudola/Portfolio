'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const items = [
  {
    num: '01',
    icon: '🔒',
    title: 'SECURITY-FIRST DEVELOPMENT',
    subtitle: 'Protecting Users by Default.',
    description: 'Building applications from the ground up with data protection, secure authentication, input validation, and encryption at every layer.',
    tags: ['OWASP', 'AUTH', 'ENCRYPTION', 'VALIDATION'],
    preview: {
      title: 'SECURITY_LAYER',
      items: ['Input Sanitization', 'JWT Authentication', 'Rate Limiting', 'CORS Policy'],
      status: 'ACTIVE',
      metric: { label: 'THREAT MODEL', value: 'Covered' }
    }
  },
  {
    num: '02',
    icon: '⚡',
    title: 'FULL-STACK EXPERTISE',
    subtitle: 'End-to-End Solutions.',
    description: 'Building complete web applications from database design to responsive frontends. React, Node.js, Express, and MongoDB — all battle-tested in production.',
    tags: ['REACT', 'NODE.JS', 'EXPRESS', 'MONGODB'],
    preview: {
      title: 'TECH_STACK',
      items: ['React 19 + Vite', 'Node.js + Express', 'MongoDB + Mongoose', 'Tailwind CSS'],
      status: 'RUNNING',
      metric: { label: 'STACK', value: 'MERN' }
    }
  },
  {
    num: '03',
    icon: '🛡️',
    title: 'CYBERSECURITY FOCUS',
    subtitle: 'Staying Ahead of Threats.',
    description: 'Applying security best practices, OWASP guidelines, and staying updated with the latest vulnerabilities. Building tools that detect and prevent attacks.',
    tags: ['PENTESTING', 'OWASP', 'CVE', 'AUDIT'],
    preview: {
      title: 'VULN_SCANNER',
      items: ['XSS Detection', 'SQL Injection Check', 'CSRF Protection', 'Dependency Audit'],
      status: 'SCANNING',
      metric: { label: 'COVERAGE', value: '100%' }
    }
  }
];

export default function WhatIDo() {
  const cardRefs = useRef([]);
  const [focusedIndex, setFocusedIndex] = useState(0);

  useEffect(() => {
    let frameId;

    const updateFocusedCard = () => {
      const viewportCenter = window.innerHeight / 2;
      let nextFocusedIndex = 0;
      let smallestDistance = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((cardElement, index) => {
        if (!cardElement) return;

        const rect = cardElement.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(cardCenter - viewportCenter);

        if (distance < smallestDistance) {
          smallestDistance = distance;
          nextFocusedIndex = index;
        }
      });

      setFocusedIndex((currentIndex) =>
        currentIndex === nextFocusedIndex ? currentIndex : nextFocusedIndex
      );
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateFocusedCard);
    };

    updateFocusedCard();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return (
    <section className="relative bg-[#edecea]" style={{ paddingLeft: '6%', paddingRight: '6%', paddingTop: '210px', paddingBottom: '210px' }}>
      <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-24 text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-slate-400"></div>
            <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-400">Core Expertise</span>
            <div className="w-12 h-px bg-slate-400"></div>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-slate-800">What I Do</h2>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            I build full-stack web applications with a focus on{' '}
            <span className="text-blue-500 font-semibold">security-first architecture</span>,
            clean code, and scalable solutions.
          </p>
        </motion.div>

        <div className="flex flex-col items-center gap-16 w-full">
          {items.map((item, index) => (
            <WhatIDoCard
              key={index}
              item={item}
              index={index}
              isFocused={focusedIndex === index}
              registerRef={(element) => {
                cardRefs.current[index] = element;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatIDoCard({ item, index, isFocused, registerRef }) {
  return (
    <motion.div
      ref={registerRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        scale: { type: 'spring', stiffness: 300, damping: 28, mass: 0.5 },
        y: { type: 'spring', stiffness: 300, damping: 28, mass: 0.5 },
        opacity: { duration: 0.2, ease: 'easeOut' },
      }}
      animate={{
        scale: isFocused ? 1.05 : 0.96,
        y: isFocused ? 0 : 10,
        opacity: isFocused ? 1 : 0.9,
      }}
      className="group app-card app-card-hover w-full max-w-[1160px] overflow-hidden"
      style={{ willChange: 'transform, opacity' }}
    >
      <div className="grid md:grid-cols-2">
        <div className="p-10 md:p-12 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-sm font-mono text-slate-400">{item.num}</span>
              <span className="text-2xl">{item.icon}</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-slate-800 tracking-wide leading-tight">
              {item.title}
            </h3>
            <div className="w-10 h-px bg-slate-300 mb-6"></div>
            <p className="text-blue-500 font-medium mb-5 leading-relaxed">{item.subtitle}</p>
            <p className="text-slate-500 leading-relaxed mb-8 md:pr-8">
              {item.description}
            </p>
            <div className="flex flex-wrap gap-3">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 border border-slate-300/80 text-slate-600 rounded-full text-xs font-semibold tracking-wider"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-r-2xl p-8 md:p-10 flex flex-col justify-between min-h-[330px]">
          <div className="flex items-center justify-between mb-8">
            <span className="text-slate-500 text-sm font-mono">{item.preview.title}</span>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${index === 2 ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`}></span>
              <span className="text-slate-400 text-xs font-semibold tracking-wider">{item.preview.status}</span>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-center gap-5">
            {item.preview.items.map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center ${i < 3 ? 'bg-emerald-500/20' : 'bg-slate-700'}`}>
                  {i < 3 ? (
                    <svg className="w-3 h-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-500"></div>
                  )}
                </div>
                <span className={`text-sm font-medium ${i < 3 ? 'text-slate-300' : 'text-slate-500'}`}>
                  {step}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-700/60">
            <span className="text-[10px] font-semibold tracking-[0.15em] uppercase text-slate-500 block mb-1">{item.preview.metric.label}</span>
            <span className="text-sm font-bold text-emerald-400">{item.preview.metric.value}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
