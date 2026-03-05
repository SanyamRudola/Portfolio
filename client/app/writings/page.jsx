'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function MyWritings() {
  const [writings, setWritings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch writings from API
    // For now, using placeholder data
    setTimeout(() => {
      setWritings([
        {
          _id: '1',
          title: 'Understanding React Hooks',
          excerpt: 'A comprehensive guide to React Hooks and how they revolutionized React development...',
          slug: 'understanding-react-hooks',
          createdAt: '2024-01-15',
          tags: ['React', 'JavaScript']
        },
        {
          _id: '2',
          title: 'Building Scalable APIs with Express',
          excerpt: 'Learn best practices for structuring and building production-ready Express APIs...',
          slug: 'building-scalable-apis',
          createdAt: '2024-01-10',
          tags: ['Node.js', 'Express', 'API']
        }
      ]);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen ">
        <div className="max-w-4xl mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="h-12 bg-gray-200 rounded-lg w-64 mb-4 animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded-lg w-96 animate-pulse"></div>
          </motion.div>

          <div className="space-y-10">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="app-card p-10"
              >
                <div className="h-8 bg-gray-200 rounded-lg w-3/4 mb-4 animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded-lg w-full mb-2 animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded-lg w-5/6 mb-6 animate-pulse"></div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <div className="h-6 bg-gray-200 rounded-full w-20 animate-pulse"></div>
                    <div className="h-6 bg-gray-200 rounded-full w-24 animate-pulse"></div>
                  </div>
                  <div className="h-4 bg-gray-200 rounded-lg w-32 animate-pulse"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen ">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-indigo-500 text-transparent bg-clip-text">
            My Writings
          </h1>
          <p className="text-xl text-slate-500 mb-12 leading-relaxed">
            Thoughts, tutorials, and insights on web development and technology.
          </p>
        </motion.div>

        <div className="space-y-10">
          {writings.map((writing, index) => (
            <motion.article
              key={writing._id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group app-card app-card-hover p-10 transition-all duration-300 hover:-translate-y-1"
            >
              <Link href={`/writings/${writing.slug}`}>
                <h2 className="text-3xl font-bold mb-5 text-slate-800 leading-snug group-hover:text-blue-500 transition-colors">
                  {writing.title}
                </h2>
              </Link>
              <p className="text-slate-500 mb-7 text-lg leading-8">{writing.excerpt}</p>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex gap-2 flex-wrap">
                  {writing.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-gradient-to-br from-blue-50/70 to-blue-100/70 text-blue-600 rounded-lg text-sm font-medium border border-blue-100 hover:bg-blue-50 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-sm text-slate-400 font-medium flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {new Date(writing.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {writings.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center py-24 px-8 app-card"
          >
            <svg className="w-20 h-20 mx-auto mb-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-2xl font-semibold text-gray-700 mb-2">No writings yet</p>
            <p className="text-gray-500">Check back soon for new content!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
