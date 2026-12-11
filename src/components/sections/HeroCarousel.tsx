'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeroSlide {
  id: string;
  label: string;
  headlineTop: string;
  headlineBottom: string;
  description: string;
  image: string;
}

const heroSlides: HeroSlide[] = [
  {
    id: 'house',
    label: 'House',
    headlineTop: 'Turnkey House Construction',
    headlineBottom: 'in Bengaluru.',
    description:
      'End-to-end residential construction with fixed BOQ pricing and milestone-backed delivery.',
    image: '/images/hero/hero-house.jpg',
  },
  {
    id: 'interior',
    label: 'Interior',
    headlineTop: 'Bespoke Modular Interiors',
    headlineBottom: 'for Modern Homes.',
    description:
      'Custom kitchens, wardrobes, and factory-finished interiors built for your space.',
    image: '/images/hero/hero-interior.jpg',
  },
  {
    id: 'valuation',
    label: 'Valuation',
    headlineTop: 'Certified Property',
    headlineBottom: 'Valuation & Assessment.',
    description:
      'Government-approved valuation reports for residential villas, plots, commercial assets, and bank loans.',
    image: '/images/hero/hero-elevation.jpg',
  },
];

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const current = heroSlides[activeIndex];

  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center pt-28 pb-24 sm:pt-32 sm:pb-24 overflow-hidden bg-navy-950">
      {/* Full-Bleed Crossfading Architectural Slides */}
      {heroSlides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 z-0 pointer-events-none transition-opacity duration-1000 ease-in-out ${
            idx === activeIndex ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden={idx !== activeIndex}
        >
          <img
            src={slide.image}
            alt={`${slide.label} — ${slide.headlineTop} ${slide.headlineBottom}`}
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/15" />
        </div>
      ))}

      {/* Left-Aligned Direct Editorial Content with Motion */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl space-y-6"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-normal tracking-tight text-white leading-[1.08]">
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="block"
              >
                {current.headlineTop}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="block"
              >
                {current.headlineBottom}
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="text-sm sm:text-base lg:text-lg text-white/90 font-sans leading-relaxed max-w-xl"
            >
              {current.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-mustard hover:bg-brand-mustard-dark text-white text-xs sm:text-sm font-semibold transition-all shadow-lg"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-semibold backdrop-blur-md border border-white/30 transition-all"
              >
                <span>Completed Projects</span>
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom-Right Corner Slide Selector (House / Interior / Valuation) */}
      <div className="absolute right-4 sm:right-8 bottom-6 sm:bottom-8 z-20 flex items-center gap-2">
        {heroSlides.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`px-3.5 py-1.5 text-[11px] font-sans font-semibold uppercase tracking-wider transition-all border ${
              idx === activeIndex
                ? 'bg-white text-navy-950 border-white shadow-md'
                : 'bg-black/35 text-white/80 border-white/25 hover:bg-black/55 hover:text-white backdrop-blur-sm'
            }`}
          >
            {slide.label}
          </button>
        ))}
      </div>

      {/* Straight Bottom Golden Strip */}
      <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-brand-mustard z-20 pointer-events-none" />
    </section>
  );
}
