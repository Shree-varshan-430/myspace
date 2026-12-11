'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface GoogleReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  location: string;
  projectType: string;
  review: string;
  initials: string;
  avatarBg: string;
}

export const googleReviewsData: GoogleReview[] = [
  {
    id: "rev-1",
    author: "P.S Vaisshnav",
    role: "1 review • 2 photos",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "Turnkey House Construction",
    review: "Good design work, my house was built by myspace engineers team and handed over on time. High quality with cost effective. Complete space utilisation and nicely crafted. Thanks to Myspace",
    initials: "PV",
    avatarBg: "bg-blue-600"
  },
  {
    id: "rev-2",
    author: "Hrithik. s",
    role: "13 reviews • 5 photos",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "Custom House Planning & Execution",
    review: "It was interesting and satisfactory to approach someone who has technical and wide knowledge on the project to be done with the budget ,design of the house according to the client's theme and was built with multiple necessary requirements",
    initials: "HS",
    avatarBg: "bg-emerald-600"
  },
  {
    id: "rev-3",
    author: "sanavas shajahan",
    role: "9 reviews",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "House Construction",
    review: "MY SPACE Engineers was a wonderful experience. I am truly thankful I called for their services. They are not only professional at what they do but also reliable and dependable. I’ve built my house under there construction and they offered great support.",
    initials: "SS",
    avatarBg: "bg-purple-600"
  },
  {
    id: "rev-4",
    author: "yogen s",
    role: "5 reviews • 8 photos",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "Engineering Consultancy",
    review: "I have known him for more than four decades and one of the most truthworthy person that I come across.",
    initials: "YS",
    avatarBg: "bg-amber-600"
  },
  {
    id: "rev-5",
    author: "King Kaliswaran",
    role: "6 reviews",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "3D Design & Elevation",
    review: "He is well knowledged, good experience & qualified engineer. Personal and professionally know him very well. He shared his technical knowledge to all friends. For me he worked 3D design for me.. friendly, Updated, skilled engineer .. all the best Engg. Saravanan",
    initials: "KK",
    avatarBg: "bg-rose-600"
  },
  {
    id: "rev-6",
    author: "Ovium N",
    role: "2 reviews",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "Civil Construction & Architecture",
    review: "Reliable and accountable, his wast and in depth knowledge in construction and allied fields makes the work upto the mark and fulfill our desire towards comfy, sturdy and aesthetic dwellings at nominal cost",
    initials: "ON",
    avatarBg: "bg-indigo-600"
  },
  {
    id: "rev-7",
    author: "Sri Sabari Marketing services",
    role: "3 reviews",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "House Design & Planning",
    review: "Excellent design given by myspace engineers for my house, Mr saravanan is very humble and patience in listening our views and ideas, good work, great, wishing him great success on further projects",
    initials: "SS",
    avatarBg: "bg-teal-600"
  },
  {
    id: "rev-8",
    author: "Balakrishna N",
    role: "Local Guide • 96 reviews • 133 photos",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "Civil & Valuation Services",
    review: "Professional & reliable service at a reasonable charges.",
    initials: "BN",
    avatarBg: "bg-cyan-600"
  },
  {
    id: "rev-9",
    author: "v.janarthanan Vadivel",
    role: "6 reviews • 4 photos",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "Civil Construction",
    review: "Best service in City....honouruble,Adjustable, dedicated .....",
    initials: "JV",
    avatarBg: "bg-sky-600"
  },
  {
    id: "rev-10",
    author: "Vaishri S",
    role: "4 reviews • 1 photo",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "Residential Construction",
    review: "Excellent work ... Trust worthy people",
    initials: "VS",
    avatarBg: "bg-blue-700"
  },
  {
    id: "rev-11",
    author: "ganesh r",
    role: "4 reviews • 1 photo",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "Project Execution",
    review: "Excellent execution and good in time management 👍",
    initials: "GR",
    avatarBg: "bg-emerald-700"
  },
  {
    id: "rev-12",
    author: "sasekumar cs",
    role: "1 review",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "Advisory & Construction",
    review: "Best advisor Excellent work",
    initials: "SC",
    avatarBg: "bg-amber-700"
  },
  {
    id: "rev-13",
    author: "Ramesh Duraisamy",
    role: "3 reviews • 9 photos",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "Civil Contracting",
    review: "Super 👌",
    initials: "RD",
    avatarBg: "bg-purple-700"
  },
  {
    id: "rev-14",
    author: "Askrish RC",
    role: "4 reviews",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "Engineering Services",
    review: "Great team.",
    initials: "AR",
    avatarBg: "bg-rose-700"
  },
  {
    id: "rev-15",
    author: "Yuvarajkarthikeyan Mani",
    role: "3 reviews",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "Civil & Design",
    review: "Super service",
    initials: "YM",
    avatarBg: "bg-teal-700"
  },
  {
    id: "rev-16",
    author: "Selva Raj",
    role: "3 reviews",
    rating: 5,
    date: "3 years ago",
    location: "Bengaluru",
    projectType: "Turnkey Construction",
    review: "My Space Engineers, Er.Saravanan = Quality for Sure, Er. Saravanan = Simplicity in his approach",
    initials: "SR",
    avatarBg: "bg-blue-800"
  }
];

export default function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const featuredReviews = googleReviewsData.slice(0, 6);
  const current = featuredReviews[activeIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featuredReviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featuredReviews.length]);

  return (
    <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur-md px-7 py-10 sm:px-14 sm:py-16 text-center shadow-2xl border border-white/60">
      <p className="text-xs font-semibold tracking-[0.22em] text-slate-600 uppercase mb-6 font-sans">
        KIND WORDS
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <blockquote className="text-lg sm:text-2xl lg:text-[26px] italic text-navy-950 leading-relaxed font-normal min-h-[120px] flex items-center justify-center">
            &ldquo;{current.review}&rdquo;
          </blockquote>

          <div className="mt-6 text-xs font-semibold tracking-[0.18em] text-slate-600 uppercase font-sans">
            {current.author} &mdash; {current.location}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2.5 mt-7">
        {featuredReviews.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View testimonial ${idx + 1}`}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              idx === activeIndex
                ? 'bg-navy-950 scale-110'
                : 'bg-slate-400/70 hover:bg-slate-600'
            }`}
          />
        ))}
      </div>

      {/* Portfolio CTA Button */}
      <div className="mt-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-brand-mustard hover:bg-brand-mustard-dark text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors shadow-md"
        >
          <span>Visit Our Portfolio</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
