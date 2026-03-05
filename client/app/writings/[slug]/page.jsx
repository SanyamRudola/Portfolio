'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function WritingDetail() {
  const { slug } = useParams();
  const [writing, setWriting] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch writing from API by slug
    // For now, using placeholder data
    setTimeout(() => {
      setWriting({
        title: 'Understanding React Hooks',
        content: `
# Introduction

React Hooks revolutionized the way we write React components. In this article, we'll explore the most commonly used hooks and best practices.

## useState

The useState hook allows you to add state to functional components.

\`\`\`javascript
const [count, setCount] = useState(0);
\`\`\`

## useEffect

The useEffect hook lets you perform side effects in functional components.

\`\`\`javascript
useEffect(() => {
  // Your code here
}, [dependencies]);
\`\`\`

## Conclusion

Hooks make our code more readable and reusable. They're an essential part of modern React development.
        `,
        createdAt: '2024-01-15',
        tags: ['React', 'JavaScript'],
        author: 'Sanyam Rudola'
      });
      setLoading(false);
    }, 500);
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen ">
        <article className="max-w-3xl mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="h-6 bg-slate-200 rounded-lg w-40 animate-pulse"></div>
            <div className="h-12 bg-slate-200 rounded-lg w-full animate-pulse"></div>
            <div className="h-12 bg-slate-200 rounded-lg w-3/4 animate-pulse"></div>
            <div className="flex gap-4">
              <div className="h-4 bg-slate-200 rounded-lg w-32 animate-pulse"></div>
              <div className="h-4 bg-slate-200 rounded-lg w-32 animate-pulse"></div>
            </div>
            <div className="flex gap-2">
              <div className="h-6 bg-slate-200 rounded-full w-20 animate-pulse"></div>
              <div className="h-6 bg-slate-200 rounded-full w-24 animate-pulse"></div>
            </div>
            <div className="space-y-3 pt-8">
              <div className="h-4 bg-slate-200 rounded-lg w-full animate-pulse"></div>
              <div className="h-4 bg-slate-200 rounded-lg w-full animate-pulse"></div>
              <div className="h-4 bg-slate-200 rounded-lg w-4/5 animate-pulse"></div>
              <div className="h-4 bg-slate-200 rounded-lg w-full animate-pulse"></div>
              <div className="h-4 bg-slate-200 rounded-lg w-3/4 animate-pulse"></div>
            </div>
          </motion.div>
        </article>
      </div>
    );
  }

  if (!writing) {
    return (
      <div className="min-h-screen  flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center app-card p-14"
        >
          <svg className="w-20 h-20 mx-auto mb-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className="text-3xl font-bold mb-4 text-slate-800">Writing Not Found</h2>
          <p className="text-slate-500 mb-6">The article you&apos;re looking for doesn&apos;t exist or has been removed.</p>
          <Link
            href="/writings"
            className="inline-flex items-center gap-2 text-blue-500 font-semibold hover:text-blue-600 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Writings
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen ">
      <article className="max-w-3xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            href="/writings"
            className="inline-flex items-center gap-2 text-blue-500 font-semibold hover:text-blue-600 transition-colors mb-8"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Writings
          </Link>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-slate-800 leading-tight">
            {writing.title}
          </h1>

          <div className="flex items-center gap-5 mb-10 text-slate-500">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="font-medium">{writing.author}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>
                {new Date(writing.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>
          </div>

          <div className="flex gap-3 mb-14">
            {writing.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-gradient-to-br from-blue-50/70 to-blue-100/70 text-blue-600 rounded-lg text-sm font-medium border border-blue-100"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="app-card p-10 md:p-14">
            <div className="prose prose-lg max-w-none">
              {/* TODO: Use a markdown parser like react-markdown */}
              <div className="whitespace-pre-wrap text-slate-600 leading-relaxed">
                {writing.content}
              </div>
            </div>
          </div>

          <div className="mt-14 pt-12 border-t-2 border-slate-200">
            <Link
              href="/writings"
              className="inline-flex items-center gap-2 text-blue-500 font-semibold hover:text-blue-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to All Writings
            </Link>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
