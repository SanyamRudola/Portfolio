'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState('');

  const labelClass = 'block text-sm font-semibold text-slate-700';
  const inputClass = 'w-full bg-white border border-slate-300 rounded-xl text-[15px] leading-6 text-slate-800 placeholder-slate-400 transition-all duration-300 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100/80';
  const fieldPaddingStyle = { padding: '10px 14px' };
  const focusShadowStyle = { boxShadow: '0 6px 16px -8px rgba(59,130,246,0.35)' };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const contactLinks = [
    {
      label: 'Email',
      value: 'rudolasanyam@gmail.com',
      href: 'mailto:rudolasanyam@gmail.com',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      label: 'GitHub',
      value: '@sanyamrudola',
      href: 'https://github.com/sanyamrudola',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
        </svg>
      )
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/sanyamrudola',
      href: 'https://www.linkedin.com/in/sanyam-rudola-a5869825a/',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      )
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#edecea] overflow-hidden">

      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(148,163,184,0.12) 1px, transparent 0)',
          backgroundSize: '24px 24px'
        }}
        animate={{ opacity: [0.12, 0.2, 0.12], backgroundPosition: ['0px 0px', '24px 18px', '0px 0px'] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-[34%] h-px bg-gradient-to-r from-transparent via-slate-300/45 to-transparent"
        animate={{ x: ['-14%', '14%', '-14%'], opacity: [0.2, 0.75, 0.2] }}
        transition={{ duration: 8.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="pointer-events-none absolute -top-24 -left-20 w-72 h-72 rounded-full bg-blue-300/20 blur-3xl"
        animate={{ x: [0, 24, 0], y: [0, 16, 0], opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute top-16 right-0 w-72 h-72 rounded-full bg-indigo-300/20 blur-3xl"
        animate={{ x: [0, -28, 0], y: [0, 20, 0], opacity: [0.35, 0.65, 0.35] }}
        transition={{ duration: 11.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute top-[172px] left-[18%] hidden lg:block h-px w-24 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent"
        animate={{ x: [-16, 20, -16], opacity: [0.25, 0.9, 0.25] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="pointer-events-none absolute top-[124px] left-[8%] w-1.5 h-1.5 rounded-full bg-blue-400/70"
        animate={{ opacity: [0.25, 1, 0.25], y: [0, -5, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute top-[164px] right-[11%] w-2 h-2 rounded-full bg-indigo-400/45"
        animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.15, 1] }}
        transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute top-[212px] right-[17%] hidden md:block text-[10px] font-mono text-slate-400/80"
        animate={{ opacity: [0.3, 0.85, 0.3] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {'</>'}
      </motion.div>

      {/* Hero header */}
      <div style={{ paddingTop: '88px', paddingBottom: '20px', paddingLeft: '5%', paddingRight: '5%' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-4 mb-3">
              <div className="w-12 h-px bg-slate-400"></div>
              <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-400">Contact</span>
              <div className="w-12 h-px bg-slate-400"></div>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5 text-slate-800">
              Let&apos;s <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 text-transparent bg-clip-text">Work Together</span>
            </h1>
            <p className="relative mt-2 md:mt-2.5 translate-x-15 md:translate-x-15 text-sm md:text-base text-slate-500 max-w-lg mx-auto leading-relaxed">
              Have a project in mind, a question, or just want to connect? Drop me a message and I&apos;ll get back to you soon.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main content - two column layout */}
      <div style={{ paddingLeft: '5%', paddingRight: '5%', paddingTop: '36px', paddingBottom: '28px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-5 lg:gap-6 items-start">

            {/* Left Column - Form */}
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              whileHover={{ y: -2 }}
              onSubmit={handleSubmit}
              className="app-card relative overflow-hidden"
              style={{ boxShadow: '0 8px 32px -8px rgba(0,0,0,0.06)' }}
            >
              <motion.div
                className="pointer-events-none absolute top-0 left-[-35%] h-px w-1/2 bg-gradient-to-r from-transparent via-blue-400/70 to-transparent"
                animate={{ x: ['0%', '220%'] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="pointer-events-none absolute top-3 right-4 hidden md:flex items-center gap-1.5 text-[10px] font-mono text-slate-400/85"
                animate={{ opacity: [0.35, 0.95, 0.35] }}
                transition={{ duration: 3.3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span>{'{'}</span>
                <span>msg</span>
                <span>{'}'}</span>
              </motion.div>
              <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-slate-50/90" style={{ padding: '16px 18px 16px' }}>
              <div className="space-y-1.5 border-b border-slate-200 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span className="text-sm font-semibold tracking-[0.08em] uppercase text-slate-500">Send a Message</span>
                </div>
                <p className="text-xs text-slate-500 leading-5">
                  Share a few details and I&apos;ll reply as soon as possible.
                </p>
              </div>

              {/* Name & Email row */}
              <div className="grid md:grid-cols-2 gap-x-4 gap-y-3">
                <div className="space-y-1.5">
                  <label htmlFor="name" className={labelClass}>
                    Name <span className="text-blue-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField('')}
                    required
                    className={inputClass}
                    style={{ ...fieldPaddingStyle, ...(focusedField === 'name' ? focusShadowStyle : {}) }}
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className={labelClass}>
                    Email <span className="text-blue-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField('')}
                    required
                    className={inputClass}
                    style={{ ...fieldPaddingStyle, ...(focusedField === 'email' ? focusShadowStyle : {}) }}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className={labelClass}>
                  Subject <span className="text-blue-400">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('subject')}
                  onBlur={() => setFocusedField('')}
                  required
                  className={inputClass}
                  style={{ ...fieldPaddingStyle, ...(focusedField === 'subject' ? focusShadowStyle : {}) }}
                  placeholder="What's this about?"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className={labelClass}>
                  Message <span className="text-blue-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField('')}
                  required
                  rows="3"
                  className={`${inputClass} resize-none`}
                  style={{ ...fieldPaddingStyle, ...(focusedField === 'message' ? focusShadowStyle : {}) }}
                  placeholder="Tell me about your project or idea..."
                />
              </div>

              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Message sent!</p>
                    <p className="text-xs text-emerald-600 mt-0.5">I&apos;ll get back to you within 24 hours.</p>
                  </div>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-xl flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Something went wrong</p>
                    <p className="text-xs text-red-600 mt-0.5">Please try again or reach out via email directly.</p>
                  </div>
                </motion.div>
              )}

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.015 }}
                whileTap={{ scale: loading ? 1 : 0.985 }}
                className="w-full bg-slate-900 text-white px-7 py-3 rounded-xl text-base font-semibold hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-0.5"
                style={{ boxShadow: '0 4px 14px -4px rgba(0,0,0,0.3)' }}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </>
                )}
              </motion.button>
              </div>
            </motion.form>

            {/* Right Column - Info & Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col gap-4"
            >
              {/* Info card */}
              <motion.div
                className="app-card relative overflow-hidden"
                whileHover={{ y: -2, scale: 1.005 }}
                transition={{ duration: 0.25 }}
              >
                <motion.div
                  className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full border border-blue-200/60"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div
                  className="pointer-events-none absolute top-0 left-[-30%] h-px w-2/5 bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent"
                  animate={{ x: ['0%', '250%'] }}
                  transition={{ duration: 4.6, repeat: Infinity, ease: 'linear' }}
                />
                <div className="pointer-events-none absolute top-8 right-10 w-2 h-2 rounded-full bg-blue-300/60" />
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90" style={{ padding: '16px 18px 16px' }}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                    <span className="text-xs font-semibold tracking-wider uppercase text-slate-500">Available for work</span>
                  </div>
                  <h2 className="text-lg md:text-xl font-bold mb-2.5 leading-snug text-slate-800">
                    Let&apos;s build something great together.
                  </h2>
                  <p className="text-slate-500 text-sm leading-5">
                    I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Whether it&apos;s a full-stack application or a security audit — let&apos;s talk.
                  </p>
                </div>
              </motion.div>

              {/* Connect links */}
              <motion.div
                className="app-card p-2 relative overflow-hidden"
                whileHover={{ y: -2, scale: 1.005 }}
                transition={{ duration: 0.25 }}
              >
                <motion.div
                  className="pointer-events-none absolute -left-5 top-10 w-10 h-10 rounded-full border border-indigo-200/45"
                  animate={{ scale: [1, 1.08, 1], opacity: [0.2, 0.45, 0.2] }}
                  transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
                />
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90" style={{ padding: '12px 12px' }}>
                <h3 className="text-sm font-bold tracking-wider uppercase text-slate-400 mb-3">Connect</h3>
                <div className="flex flex-col gap-2.5">
                  {contactLinks.map((link, index) => (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      whileHover={{ x: 5, scale: 1.01 }}
                      className="group app-card app-card-hover p-1.5 transition-all duration-300"
                    >
                      <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/90" style={{ padding: '9px 10px' }}>
                        <div className="min-w-0 flex items-center gap-3">
                          <span className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 group-hover:text-blue-500 group-hover:border-blue-200 transition-all duration-300 group-hover:scale-105 flex items-center justify-center">
                            {link.icon}
                          </span>
                          <div className="min-w-0">
                            <p className="text-[10px] font-semibold tracking-wider uppercase text-slate-400 mb-0.5">{link.label}</p>
                            <p className="text-slate-700 font-medium leading-snug truncate transition-colors group-hover:text-blue-500">{link.value}</p>
                          </div>
                        </div>
                        <svg className="w-4 h-4 text-slate-300 ml-auto flex-shrink-0 group-hover:text-slate-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </motion.a>
                  ))}
                </div>
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
}
