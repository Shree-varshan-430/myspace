import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Home
} from 'lucide-react';
import { projectsData } from '@/data/projects';
import { faqsData } from '@/data/faqs';
import FaqAccordion from '@/components/faq/FaqAccordion';
import ServicesCarousel from '@/components/sections/ServicesCarousel';
import HeroCarousel from '@/components/sections/HeroCarousel';
import PortfolioCarousel from '@/components/sections/PortfolioCarousel';
import TestimonialsCarousel from '@/components/sections/TestimonialsCarousel';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/ScrollReveal';

export default function HomePage() {
  const featuredProjects = projectsData.slice(0, 6);
  const homeFaqs = faqsData.filter((f) => f.featuredOnHome);

  return (
    <div className="flex flex-col">
      {/* ============================================================
          1. HERO SECTION (CAROUSEL: HOUSE / INTERIOR / ELEVATION)
      ============================================================ */}
      <HeroCarousel />

      {/* ============================================================
          2. ABOUT US SECTION
      ============================================================ */}
      <section id="about-section" className="relative overflow-hidden py-16 sm:py-20 lg:py-24 bg-white scroll-mt-20">
        {/* Subtle Golden & Slate-Blue Architectural Drawing in Bottom-Right Corner Only */}
        <div
          className="absolute right-0 bottom-0 w-[340px] sm:w-[460px] lg:w-[560px] h-[250px] sm:h-[330px] lg:h-[400px] pointer-events-none opacity-[0.42] bg-contain bg-right-bottom bg-no-repeat"
          style={{
            backgroundImage: "url('/images/backgrounds/corner-floorplan-gold.jpg')",
            maskImage: 'radial-gradient(ellipse at bottom right, black 45%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse at bottom right, black 45%, transparent 80%)',
          }}
          aria-hidden="true"
        />
        {/* Faint Vertical Brand Watermark */}
        <div
          className="hidden lg:flex items-center justify-center absolute left-4 xl:left-8 top-1/2 -translate-y-1/2 -rotate-90 origin-center pointer-events-none select-none z-0"
          aria-hidden="true"
        >
          <span className="text-6xl xl:text-7xl font-extrabold tracking-[0.28em] text-navy-950/[0.04] uppercase whitespace-nowrap">
            MY SPACE
          </span>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="up" duration={0.7} className="space-y-6">
            <p className="text-[15px] font-serif text-brand-mustard-dark tracking-[0.06em]">
              about
            </p>

            <div className="w-px h-10 bg-slate-300 mx-auto" />

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-navy-950 tracking-[0.18em] uppercase leading-[1.15]">
              MY SPACE
            </h2>

            <div className="space-y-5 text-sm sm:text-base text-slate-600 font-sans leading-relaxed tracking-[0.015em] max-w-2xl mx-auto pt-2">
              <p>
                Plan, design and build with My Space, a Bengaluru team with more than 10 years of industry experience.
              </p>
              <p>
                My Space brings construction, interior design and property valuation together for residential and commercial projects across Bengaluru. From architectural drawings and soil testing to construction and custom modular interiors, one team coordinates each stage so you know what’s happening and what comes next.
              </p>
              <p>
                We agree on project milestones, communicate costs clearly and follow consistent engineering standards throughout construction. We also provide professional property valuation and assessment when you need to understand what your property is worth.
              </p>
            </div>

            <div className="pt-4 flex items-center justify-center gap-8 text-[11px] font-sans font-medium tracking-[0.22em] uppercase">
              <Link
                href="/about"
                className="text-brand-mustard-dark hover:text-navy-950 border-b border-brand-mustard hover:border-navy-950 pb-1 transition-colors"
              >
                Learn More About My Space
              </Link>
              <Link
                href="/process"
                className="text-brand-mustard-dark hover:text-navy-950 border-b border-brand-mustard hover:border-navy-950 pb-1 transition-colors"
              >
                Our Process
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================
          3. OUR CORE SERVICES (CAROUSEL)
      ============================================================ */}
      <section id="services" className="py-16 sm:py-20 lg:py-24 bg-surface-ice border-y border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServicesCarousel />
        </div>
      </section>

      {/* ============================================================
          4. PORTFOLIO SECTION (CAROUSEL)
      ============================================================ */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PortfolioCarousel projects={featuredProjects} />
        </div>
      </section>

      {/* ============================================================
          5. TESTIMONIALS SECTION
      ============================================================ */}
      <section className="relative py-20 lg:py-28 overflow-hidden border-b border-slate-200 bg-navy-950">
        <div
          className="absolute inset-0 pointer-events-none bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/company/interior-design-hero.jpeg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none bg-navy-950/25"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <TestimonialsCarousel />
        </div>
      </section>

      {/* ============================================================
          6. FAQ SECTION
      ============================================================ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column */}
            <ScrollReveal direction="right" duration={0.7} className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <div className="flex items-center gap-2 text-brand-mustard-dark text-xs font-semibold uppercase tracking-wider">
                <Home className="w-4 h-4 text-brand-mustard" />
                <span>Questions & Answers</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-950 tracking-tight leading-snug">
                Frequently Asked Questions
              </h2>

              <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed">
                Key questions about construction costs, approval processes, timelines, and valuation in Bengaluru.
              </p>

              <div className="pt-2">
                <Link
                  href="/faqs"
                  className="inline-flex items-center gap-2 text-xs font-bold text-brand-mustard-dark hover:text-navy-950 uppercase tracking-wider transition-colors group"
                >
                  <span>Explore all {faqsData.length} FAQs</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </ScrollReveal>

            {/* Right Column */}
            <ScrollReveal direction="left" duration={0.7} delay={0.15} className="lg:col-span-7">
              <FaqAccordion
                faqs={homeFaqs}
                limit={6}
                title=""
                className="py-0"
                showViewAll={false}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
