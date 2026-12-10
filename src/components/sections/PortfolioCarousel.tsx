'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';

interface PortfolioCarouselProps {
  projects: ProjectItem[];
}

export default function PortfolioCarousel({ projects }: PortfolioCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);

  const scrollToCard = (index: number, behavior: ScrollBehavior = 'smooth') => {
    if (!scrollRef.current || projects.length === 0) return;
    const wrapped = ((index % projects.length) + projects.length) % projects.length;
    setActiveIndex(wrapped);
    const container = scrollRef.current;
    const cards = container.querySelectorAll<HTMLElement>('.portfolio-card');
    const target = cards[wrapped];
    if (target) {
      const offset = target.offsetLeft - (container.clientWidth - target.clientWidth) / 2;
      container.scrollTo({ left: offset, behavior });
    }
  };

  useEffect(() => {
    // Center the 2nd card on initial load so left & right cards are blurred
    if (projects.length > 1) {
      scrollToCard(1, 'auto');
    }
  }, [projects.length]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const handleScroll = () => {
      const center = container.scrollLeft + container.clientWidth / 2;
      const cards = container.querySelectorAll<HTMLElement>('.portfolio-card');
      let closest = 0;
      let minDist = Infinity;
      cards.forEach((card, idx) => {
        const cardCenter = card.offsetLeft + card.clientWidth / 2;
        const dist = Math.abs(center - cardCenter);
        if (dist < minDist) {
          minDist = dist;
          closest = idx;
        }
      });
      setActiveIndex(closest);
    };
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="space-y-10">
      {/* Centered Heading Flanked by Circular Navigation Arrows */}
      <div className="relative flex items-center justify-center max-w-4xl mx-auto px-12 sm:px-16">
        <button
          type="button"
          onClick={() => scrollToCard(activeIndex - 1)}
          aria-label="Previous projects"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border border-slate-200 shadow-md hover:shadow-lg hover:border-brand-mustard text-navy-950 hover:text-brand-mustard-dark flex items-center justify-center transition-all active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-navy-950 tracking-tight leading-tight">
            Portfolio
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-sans max-w-xl mx-auto leading-relaxed">
            Draw inspiration for your space from our completed residential villas, commercial builds, and turnkey interiors across Bengaluru.
          </p>
        </div>

        <button
          type="button"
          onClick={() => scrollToCard(activeIndex + 1)}
          aria-label="Next projects"
          className="absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border border-slate-200 shadow-md hover:shadow-lg hover:border-brand-mustard text-navy-950 hover:text-brand-mustard-dark flex items-center justify-center transition-all active:scale-95"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Horizontal Carousel Track (Center Card Clear, Side Cards Blurred) */}
      <div
        ref={scrollRef}
        className="flex gap-6 sm:gap-8 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scrollbar-none px-4 sm:px-12 lg:px-24"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {projects.map((project, idx) => {
          const isCenter = idx === activeIndex;
          return (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className={`portfolio-card flex-none w-[310px] sm:w-[355px] lg:w-[385px] snap-center group rounded-[32px] sm:rounded-[36px] overflow-hidden bg-white text-navy-950 border border-slate-200 shadow-elevated p-3 sm:p-3.5 flex flex-col justify-between transition-all duration-500 ${
              isCenter
                ? 'scale-100 opacity-100 blur-0 hover:border-brand-blue/60 hover:shadow-2xl z-10'
                : 'scale-95 opacity-65 blur-[2px] hover:opacity-90 hover:blur-0'
            }`}
          >
            {/* Top Image Frame */}
            <div className="relative aspect-[1/1] sm:aspect-[4/3.8] rounded-[26px] overflow-hidden bg-slate-100">
              <img
                src={project.heroImage}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Top Centered Category Pill */}
              <div className="absolute top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-brand-blue/90 backdrop-blur-md text-white text-[11px] font-semibold tracking-wide shadow-md z-10 whitespace-nowrap">
                {project.category}
              </div>

              {/* Bottom Center Notch */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-end z-10 select-none pointer-events-none">
                <svg className="w-3.5 h-3.5 text-white block shrink-0 -mr-px" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M16 16H0C8.83656 16 16 8.83656 16 0V16Z" />
                </svg>

                <div className="bg-white text-navy-950 px-4 py-1.5 font-mono text-xs font-bold tracking-wider rounded-t-xl border-t border-slate-100 shadow-sm whitespace-nowrap">
                  {project.builtUpArea}
                </div>

                <svg className="w-3.5 h-3.5 text-white block shrink-0 -ml-px" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M0 16H16C7.16344 16 0 8.83656 0 0V16Z" />
                </svg>
              </div>
            </div>

            {/* Middle Identity Row */}
            <div className="px-2 sm:px-3 pt-4 pb-3 flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-surface-ice border border-blue-100 text-brand-blue flex items-center justify-center shrink-0 group-hover:bg-brand-blue group-hover:text-white group-hover:border-brand-blue transition-colors shadow-sm">
                <span className="font-bold text-base">M</span>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-base sm:text-lg text-navy-950 truncate group-hover:text-brand-blue transition-colors">
                  {project.title}
                </h3>
                <p className="text-[11px] font-mono text-slate-500 uppercase tracking-wider truncate">
                  {project.location}
                </p>
              </div>
            </div>

            {/* Bottom Metrics Tray */}
            <div className="p-3.5 rounded-2xl bg-surface-ice border border-slate-200/80 flex items-center justify-between mt-1">
              <div className="flex-1 pr-3 min-w-0">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                  LOCATION
                </span>
                <span className="text-xs font-bold text-navy-950 truncate block mt-0.5">
                  {project.location.split(',')[0]}
                </span>
              </div>

              <div className="w-px h-6 bg-slate-200" />

              <div className="flex-1 pl-4 text-right min-w-0">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                  STATUS
                </span>
                <span className="text-xs font-bold text-brand-blue truncate block mt-0.5">
                  {project.status}
                </span>
              </div>
            </div>
          </Link>
          );
        })}
      </div>
    </div>
  );
}
