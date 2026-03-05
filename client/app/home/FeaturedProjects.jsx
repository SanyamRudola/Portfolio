'use client';

import { motion } from 'framer-motion';

const projects = [
  {
    num: '01',
    title: 'SECURE AUTH SYSTEM',
    subtitle: 'JWT Authentication Platform.',
    description: 'Role-based authentication system with encrypted passwords, session management, and secure token refresh. Built with security-first architecture from the ground up.',
    tags: ['NODE.JS', 'JWT', 'BCRYPT', 'EXPRESS'],
    impact: 'Zero-trust auth flow',
    role: 'DEVELOPER',
    year: '2025',
    image: '/project1.png',
    gradient: 'from-blue-400 to-blue-500',
    preview: {
      title: 'AUTH_SYSTEM_v2.0',
      status: 'PROTECTED',
      steps: ['ENCRYPT', 'VALIDATE', 'AUTHORIZE', 'SESSION'],
      metric1: { label: 'TOKENS', value: 'JWT+RT' },
      metric2: { label: 'ENCRYPTION', value: 'bcrypt' },
      metric3: { label: 'STATUS', value: 'SECURED' },
    }
  },
  {
    num: '02',
    title: 'E-COMMERCE PLATFORM',
    subtitle: 'Full-Stack Shopping Solution.',
    description: 'Complete e-commerce platform with secure payment integration, real-time inventory management, and comprehensive admin dashboard for business analytics.',
    tags: ['REACT', 'EXPRESS', 'MONGODB', 'STRIPE'],
    impact: 'End-to-end commerce',
    role: 'FULL-STACK DEV',
    year: '2025',
    image: '/project2.png',
    gradient: 'from-indigo-400 to-indigo-500',
    preview: {
      title: 'COMMERCE_v1.0',
      status: 'PROCESSING',
      steps: ['CATALOG', 'CART', 'PAYMENT', 'FULFILL'],
      metric1: { label: 'PAYMENTS', value: 'Stripe' },
      metric2: { label: 'DATABASE', value: 'MongoDB' },
      metric3: { label: 'STATUS', value: 'LIVE' },
    }
  },
  {
    num: '03',
    title: 'SECURITY AUDIT TOOL',
    subtitle: 'Automated Vulnerability Scanner.',
    description: 'Automated security testing tool for web applications, scanning for OWASP Top 10 vulnerabilities and generating comprehensive security reports with remediation steps.',
    tags: ['PYTHON', 'OWASP', 'API', 'AUTOMATION'],
    impact: 'Scan in seconds',
    role: 'SECURITY DEV',
    year: '2024',
    image: '/project3.png',
    gradient: 'from-red-500 to-red-600',
    preview: {
      title: 'AUDIT_TOOL_v3.1',
      status: 'SCANNING',
      steps: ['CRAWL', 'DETECT', 'ANALYZE', 'REPORT'],
      metric1: { label: 'CHECKS', value: '200+' },
      metric2: { label: 'OWASP', value: 'Top 10' },
      metric3: { label: 'STATUS', value: 'ACTIVE' },
    }
  }
];

export default function FeaturedProjects() {
  return (
    <section className="relative bg-[#edecea]" style={{ paddingLeft: '6%', paddingRight: '6%', paddingTop: '112px', paddingBottom: '104px' }}>
      <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-7 md:mb-9"
        >
          <div className="flex items-center gap-4 mb-3">
            <div className="w-12 h-px bg-slate-400"></div>
            <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-400">Selected Projects</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-3 text-slate-800">Things I&apos;ve Built</h2>
          <p className="text-lg md:text-xl text-slate-500 max-w-lg leading-relaxed">
            A selection of projects that reflect how I think about software — systems that are thoughtful, performant, and built to be understood.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.3 }}
              className="group app-card app-card-hover overflow-hidden flex flex-col cursor-pointer max-w-[386px] w-full mx-auto"
            >
              {/* Project Image */}
              <div className="relative h-36 overflow-hidden border-b border-slate-200/80">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/20"></div>
              </div>

              {/* Project Info */}
              <div className="p-5 md:p-6 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono text-slate-400 block">{project.num}</span>
                  <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-400">{project.year}</span>
                </div>

                <div className="space-y-2 mb-4">
                  <h3 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight leading-tight line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 font-medium text-sm md:text-base leading-relaxed">{project.subtitle}</p>
                </div>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 border border-slate-200 text-slate-500 rounded-full text-[11px] font-semibold tracking-wider bg-slate-50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="border-t border-slate-200 pt-4 mt-auto">
                  <div>
                    <span className="text-[10px] font-semibold tracking-[0.15em] uppercase text-slate-400 block mb-1">Impact</span>
                    <span className="text-base md:text-lg font-bold text-slate-800 leading-none">{project.impact}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-5 md:mt-6"
        >
          <span className="inline-flex items-center gap-2 text-blue-500 font-semibold text-lg md:text-xl cursor-default">
            View All Projects
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </motion.div>
      </div>
    </section>
  );
}
