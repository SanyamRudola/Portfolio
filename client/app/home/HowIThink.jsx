'use client';

import { motion } from 'framer-motion';

const principles = [
  {
    num: '01',
    icon: '🔐',
    title: 'SECURITY-FIRST MINDSET',
    subtitle: 'Defense in Depth.',
    description: 'Building applications with security as a core principle, not an afterthought. Every feature is designed with potential threats in mind — from input validation to encrypted storage.',
    tags: ['THREAT MODELING', 'ZERO TRUST', 'DEFENSE', 'AUDIT'],
    preview: {
      title: 'SECURITY_MINDSET',
      items: ['Threat Assessment', 'Attack Surface Analysis', 'Vulnerability Patching', 'Incident Response'],
      status: 'VIGILANT',
      metric: { label: 'APPROACH', value: 'Proactive' }
    }
  },
  {
    num: '02',
    icon: '✨',
    title: 'CLEAN & MAINTAINABLE CODE',
    subtitle: 'Quality Over Shortcuts.',
    description: "Writing code that's not only functional but also readable and maintainable. Consistent patterns, clear naming, proper documentation — because code is read more than it's written.",
    tags: ['SOLID', 'DRY', 'PATTERNS', 'TESTING'],
    preview: {
      title: 'CODE_QUALITY',
      items: ['Consistent Architecture', 'Comprehensive Tests', 'Clear Documentation', 'Code Reviews'],
      status: 'PRISTINE',
      metric: { label: 'STANDARD', value: 'Production' }
    }
  },
  {
    num: '03',
    icon: '📚',
    title: 'CONTINUOUS LEARNING',
    subtitle: 'Always Evolving.',
    description: 'Staying updated with the latest security threats, development practices, and emerging technologies. The tech landscape evolves daily — and so should every developer.',
    tags: ['RESEARCH', 'COMMUNITY', 'PRACTICE', 'GROWTH'],
    preview: {
      title: 'LEARNING_PATH',
      items: ['New Frameworks & Tools', 'Security Advisories', 'Open Source Contributions', 'Technical Writing'],
      status: 'LEARNING',
      metric: { label: 'MINDSET', value: 'Growth' }
    }
  },
  {
    num: '04',
    icon: '📝',
    title: 'THOUGHTFUL TECH WRITING',
    subtitle: 'Sharing Through Writing.',
    description: 'I write to simplify complex ideas for developers — from React architecture to backend security patterns. Writing helps me refine thinking and communicate clearly.',
    tags: ['WRITING', 'REACT', 'NODE.JS', 'SECURITY'],
    preview: {
      title: 'REACT_HOOKS.md',
      items: ['useState Patterns', 'useEffect Strategy', 'Context Boundaries', 'Performance Notes'],
      status: 'PUBLISHED',
      metric: { label: 'READ TIME', value: '5 min' }
    }
  },
  {
    num: '05',
    icon: '🔍',
    title: 'SECURE API THINKING',
    subtitle: 'Practical Security Guidance.',
    description: 'I turn security-first API practices into practical guides — authentication, validation, rate limiting, and hardened defaults for production-grade systems.',
    tags: ['API', 'AUTH', 'VALIDATION', 'HARDENING'],
    preview: {
      title: 'SECURE_API.md',
      items: ['JWT & Access Control', 'Input Validation', 'Rate Limiting', 'CORS & Headers'],
      status: 'PUBLISHED',
      metric: { label: 'READ TIME', value: '8 min' }
    }
  }
];

export default function HowIThink() {
  return (
    <section className="relative bg-[#edecea]" style={{ paddingLeft: '6%', paddingRight: '6%', paddingTop: '210px', paddingBottom: '210px' }}>
      <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-slate-400"></div>
            <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-400">Development Philosophy</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-slate-800">How I Think</h2>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl leading-relaxed">
            Core principles that guide every line of code I write — from architecture decisions to deployment strategies.
          </p>
        </motion.div>

        <div className="flex flex-col gap-16">
          {principles.map((principle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="group app-card app-card-hover overflow-hidden max-w-[1160px] w-full mx-auto"
            >
              <div className="grid md:grid-cols-2">
                {/* Left: Info */}
                <div className="p-10 md:p-12 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <span className="text-sm font-mono text-slate-400">{principle.num}</span>
                      <span className="text-2xl">{principle.icon}</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-6 text-slate-800 tracking-wide leading-tight">
                      {principle.title}
                    </h3>
                    <div className="w-10 h-px bg-slate-300 mb-6"></div>
                    <p className="text-blue-500 font-medium mb-5 leading-relaxed">{principle.subtitle}</p>
                    <p className="text-slate-500 leading-relaxed mb-8 md:pr-8">
                      {principle.description}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {principle.tags.map((tag) => (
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

                {/* Right: Dark Preview */}
                <div className="bg-slate-900 rounded-r-2xl p-8 md:p-10 flex flex-col justify-between min-h-[330px]">
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-slate-500 text-sm font-mono">{principle.preview.title}</span>
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${index === 2 ? 'bg-blue-400 animate-pulse' : 'bg-emerald-400'}`}></span>
                      <span className="text-slate-400 text-xs font-semibold tracking-wider">{principle.preview.status}</span>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col justify-center gap-5">
                    {principle.preview.items.map((step, i) => (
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
                    <span className="text-[10px] font-semibold tracking-[0.15em] uppercase text-slate-500 block mb-1">{principle.preview.metric.label}</span>
                    <span className="text-sm font-bold text-emerald-400">{principle.preview.metric.value}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
