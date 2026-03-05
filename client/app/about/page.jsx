'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import ScrollLink from '@/components/ScrollLink';

export default function About() {
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  return (
    <div className="min-h-screen">
      {/* Section Navigation */}
      <div className="sticky top-16 bg-[#edecea] border-b shadow-sm z-40">
        <div className="max-w-4xl mx-auto px-4">
          <nav className="flex space-x-6 py-4 overflow-x-auto">
            <ScrollLink to="about-me" className="whitespace-nowrap hover:text-blue-500">
              About Me
            </ScrollLink>
            <ScrollLink to="experience" className="whitespace-nowrap hover:text-blue-500">
              Experience
            </ScrollLink>
            <ScrollLink to="projects" className="whitespace-nowrap hover:text-blue-500">
              Projects
            </ScrollLink>
            <ScrollLink to="skills" className="whitespace-nowrap hover:text-blue-500">
              What I Work With
            </ScrollLink>
            <ScrollLink to="cta" className="whitespace-nowrap hover:text-blue-500">
              Let&apos;s Connect
            </ScrollLink>
          </nav>
        </div>
      </div>

      {/* About Me Section */}
      <section id="about-me" className="py-24 px-4 ">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-indigo-500 text-transparent bg-clip-text">
              About Me
            </h2>
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg text-slate-600 leading-relaxed"
              >
                I&apos;m Sanyam Rudola, a passionate full-stack developer with a strong interest in cybersecurity.
                My journey in tech combines software development expertise with security-conscious design,
                ensuring that every application I build is both functional and secure.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-slate-600 leading-relaxed"
              >
                I specialize in building full-stack web applications with modern technologies while implementing
                security best practices. From secure authentication systems to data encryption, I ensure that
                security is built into every layer of the application.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-slate-600 leading-relaxed"
              >
                When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing to open source,
                or writing about my learnings.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold mb-16 text-slate-800"          >
            Experience          </motion.h2>
          <div className="space-y-12">
            {/* Timeline Item 1 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative pl-10 border-l-4 border-blue-400 hover:border-blue-500 transition-colors"
            >
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-blue-500 border-4 border-white shadow-lg"></div>
              <div className="mb-2 text-sm font-semibold text-blue-500 uppercase tracking-wide">2023 - Present</div>
              <h3 className="text-2xl font-bold mb-2 text-slate-800">Full-Stack Developer</h3>
              <p className="text-slate-600 mb-3 font-medium">Building Secure Applications</p>
              <p className="text-slate-500 leading-relaxed">
                Specializing in secure full-stack development with focus on implementing security best practices,
                authentication systems, and vulnerability prevention across the entire application stack.
              </p>
            </motion.div>

            {/* Timeline Item 2 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative pl-10 border-l-4 border-blue-400 hover:border-blue-500 transition-colors"
            >
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-blue-500 border-4 border-white shadow-lg"></div>
              <div className="mb-2 text-sm font-semibold text-blue-500 uppercase tracking-wide">2021 - 2023</div>
              <h3 className="text-2xl font-bold mb-2 text-slate-800">Web Developer & Security Learner</h3>
              <p className="text-slate-600 mb-3 font-medium">Building & Securing Applications</p>
              <p className="text-slate-500 leading-relaxed">
                Developed multiple client projects while deepening knowledge in cybersecurity practices,
                OWASP guidelines, and secure coding standards.
              </p>
            </motion.div>

            {/* Timeline Item 3 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative pl-10 border-l-4 border-blue-400 hover:border-blue-500 transition-colors"
            >
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-blue-500 border-4 border-white shadow-lg"></div>
              <div className="mb-2 text-sm font-semibold text-blue-500 uppercase tracking-wide">2020 - 2021</div>
              <h3 className="text-2xl font-bold mb-2 text-slate-800">Started Development Journey</h3>
              <p className="text-slate-600 mb-3 font-medium">Learning Full-Stack Development</p>
              <p className="text-slate-500 leading-relaxed">
                Began my journey into web development, learning modern frameworks and discovering
                the importance of security in application development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 ">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl font-bold mb-6 text-slate-800">Notable Projects</h2>
            <p className="text-xl text-slate-500 mb-12 leading-relaxed">
              Here are some projects I&apos;m particularly proud of. Each one taught me something valuable
              and represents my commitment to quality and innovation.
            </p>
          </motion.div>
          
          <div className="grid gap-10">
            {[
              {
                title: 'Secure Authentication System',
                description: 'Built a comprehensive auth system with JWT, refresh tokens, email verification, and role-based access control. Implemented security measures against common vulnerabilities.',
                tags: ['React', 'Node.js', 'MongoDB', 'JWT', 'bcrypt']
              },
              {
                title: 'E-Commerce Platform',
                description: 'Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard. Focus on performance optimization and secure transactions.',
                tags: ['React', 'Express.js', 'PostgreSQL', 'Stripe', 'Redis']
              },
              {
                title: 'Security Audit Tool',
                description: 'Developed a tool to audit web applications for common security vulnerabilities including XSS, SQL injection, and CSRF. Generates comprehensive security reports.',
                tags: ['Python', 'React', 'Security', 'OWASP', 'API']
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group app-card app-card-hover p-10 transition-all duration-300 hover:-translate-y-1"
              >
                <h3 className="text-2xl font-bold mb-4 text-slate-800 leading-snug group-hover:text-blue-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-500 mb-7 leading-7">
                  {project.description}
                </p>
                <div className="flex gap-3 flex-wrap">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-blue-50/70 text-blue-600 rounded-lg text-sm font-medium border border-blue-100 hover:bg-blue-50 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-4 ">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold mb-16 text-slate-800"
          >
            What I Work With
          </motion.h2>
          
          {/* Core Skills */}
          <div className="mb-16">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-bold mb-8 text-slate-800"
            >
              Core Technologies
            </motion.h3>
            <div className="grid md:grid-cols-2 gap-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="app-card p-8"
              >
                <h4 className="font-bold text-xl mb-4 text-blue-500">Frontend</h4>
                <div className="flex flex-wrap gap-3">
                  {['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'HTML5', 'CSS3'].map((skill, index) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                      className="px-4 py-2 bg-gradient-to-br from-blue-50/70 to-blue-100/70 text-blue-600 rounded-lg shadow-sm font-medium hover:shadow-md hover:-translate-y-0.5 transition-all cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="app-card p-8"
              >
                <h4 className="font-bold text-xl mb-4 text-emerald-500">Backend & Security</h4>
                <div className="flex flex-wrap gap-3">
                  {['Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'REST APIs', 'OWASP Security'].map((skill, index) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                      className="px-4 py-2 bg-gradient-to-br from-emerald-50/70 to-emerald-100/70 text-emerald-600 rounded-lg shadow-sm font-medium hover:shadow-md hover:-translate-y-0.5 transition-all cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Cybersecurity Skills */}
          <div className="mb-16">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-bold mb-8 text-slate-800"
            >
              Cybersecurity Focus
            </motion.h3>
            <div className="grid md:grid-cols-2 gap-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="app-card p-8"
              >
                <h4 className="font-bold text-xl mb-4 text-rose-500">Security Practices</h4>
                <div className="flex flex-wrap gap-3">
                  {['Secure Authentication', 'Data Encryption', 'Input Validation', 'XSS Prevention'].map((skill, index) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                      className="px-4 py-2 bg-gradient-to-br from-rose-50/70 to-rose-100/70 text-rose-600 rounded-lg shadow-sm font-medium hover:shadow-md hover:-translate-y-0.5 transition-all cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="app-card p-8"
              >
                <h4 className="font-bold text-xl mb-4 text-rose-500">Security Tools</h4>
                <div className="flex flex-wrap gap-3">
                  {['CSRF Protection', 'Rate Limiting', 'Helmet.js', 'SQL Injection Prevention'].map((skill, index) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                      className="px-4 py-2 bg-gradient-to-br from-rose-50/70 to-rose-100/70 text-rose-600 rounded-lg shadow-sm font-medium hover:shadow-md hover:-translate-y-0.5 transition-all cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Exploring */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-bold mb-8 text-slate-800"
            >
              Currently Exploring
            </motion.h3>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-wrap gap-4"
            >
              {['TypeScript', 'Penetration Testing', 'Ethical Hacking', 'Docker', 'CI/CD Security'].map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                  className="px-5 py-3 bg-gradient-to-br from-violet-50/70 to-violet-100/70 text-violet-600 rounded-lg border-2 border-violet-100 font-medium shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Soft CTA */}
      <section id="cta" className="py-24 px-4 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Interested in Working Together?
          </h2>
          <p className="text-xl text-blue-100/80 mb-10 leading-relaxed max-w-2xl mx-auto">
            I&apos;m always open to discussing new projects, creative ideas, or opportunities to contribute
            to amazing teams building secure and scalable solutions.
          </p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 bg-white/70 text-blue-500 px-10 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all duration-300 shadow-2xl hover:shadow-3xl hover:-translate-y-1"
            >
              Let&apos;s Talk
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
