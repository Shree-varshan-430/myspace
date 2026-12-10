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
import PortfolioCarousel from '@/components/sections/PortfolioCarousel';
import TestimonialsCarousel from '@/components/sections/TestimonialsCarousel';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/ScrollReveal';

export default function HomePage() {
  const featuredProjects = projectsData.slice(0, 6);
  const homeFaqs = faqsData.filter((f) => f.featuredOnHome);

  return (
    <div className="flex flex-col">
      {/* ============================================================
          1. HERO SECTION
      ============================================================ */}
      <section className="relative min-h-[88vh] lg:min-h-[92vh] flex flex-col justify-center pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-surface-ice">
        {/* Residential Architectural Hero Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img
            src="/images/hero/residential-hero-banner.jpg"
            alt="My Space Residential Villa Construction & Architectural Engineering in Bangalore"
            className="w-full h-full object-cover object-right lg:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/10 lg:from-white/95 lg:via-white/75 lg:to-transparent" />
        </div>

        {/* Main Content Area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <ScrollReveal direction="up" delay={0.1} duration={0.8} className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 text-brand-mustard-dark text-xs sm:text-sm font-bold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-brand-mustard" />
              <span>Building Bengaluru&apos;s Future</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-navy-950 leading-[1.12]">
              <span className="block">We Design, We Build,</span>
              <span className="block mt-1 text-brand-mustard">And We Value It.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-700 font-sans leading-relaxed max-w-xl">
              Architectural design, turnkey house construction, bespoke modular interiors, and property valuation under one roof across Bengaluru.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-brand-mustard text-white text-sm font-semibold hover:bg-brand-mustard-dark active:scale-[0.98] transition-all shadow-lg shadow-brand-mustard/25"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-navy-950 hover:bg-navy-800 text-white text-sm font-semibold active:scale-[0.98] transition-all shadow-md"
              >
                <span>Completed Projects</span>
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* Angled V-Shape Hero Bottom Divider with Mustard Yellow Accent */}
        <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none leading-none">
          <svg
            viewBox="0 0 1440 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-10 sm:h-14 lg:h-[72px] block"
            preserveAspectRatio="none"
          >
            <path d="M0 0L720 68L1440 0V72H0V0Z" fill="#FAF9F6" />
            <path d="M0 0L720 68L1440 0" stroke="#D99B26" strokeWidth="3" />
          </svg>
        </div>
      </section>

      {/* ============================================================
          2. ABOUT US SECTION
      ============================================================ */}
      <section id="about-section" className="relative overflow-hidden py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] scroll-mt-20">
        {/* Subtle Architectural Floorplan in Bottom-Right Corner Only */}
        <div
          className="absolute right-0 bottom-0 w-[320px] sm:w-[440px] lg:w-[540px] h-[240px] sm:h-[320px] lg:h-[380px] pointer-events-none opacity-[0.22] bg-contain bg-right-bottom bg-no-repeat"
          style={{
            backgroundImage: "url('/images/backgrounds/corner-floorplan-bg.jpg')",
            maskImage: 'radial-gradient(ellipse at bottom right, black 40%, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse at bottom right, black 40%, transparent 78%)',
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
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Story & Philosophy */}
            <ScrollReveal direction="right" duration={0.7} className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3 text-brand-mustard-dark text-xs font-bold uppercase tracking-wider">
                <span className="w-8 h-[2px] bg-brand-mustard inline-block shrink-0" />
                <span>Complete building solutions under one roof</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-950 tracking-tight leading-snug">
                Construction, Interiors &amp; Property Valuation in Bangalore
              </h2>

              <div className="space-y-3.5 text-sm sm:text-base text-slate-700 font-sans leading-relaxed">
                <p className="font-semibold text-navy-950">
                  Plan, design and build with My Space, a Bengaluru team with more than 10 years of industry experience.
                </p>
                <p>
                  My Space brings construction, interior design and property valuation together for residential and commercial projects across Bengaluru. From architectural drawings and soil testing to construction and custom modular interiors, one team coordinates each stage so you know what’s happening and what comes next.
                </p>
                <p>
                  We agree on project milestones, communicate costs clearly and follow consistent engineering standards throughout construction. We also provide professional property valuation and assessment when you need to understand what your property is worth.
                </p>
              </div>

              {/* Core Feature Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="flex items-center gap-2.5 text-navy-950 font-sans font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-brand-mustard shrink-0" />
                  <span>Turnkey House Construction</span>
                </div>

                <div className="flex items-center gap-2.5 text-navy-950 font-sans font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-brand-mustard shrink-0" />
                  <span>Architectural 2D Drawings &amp; 3D Visualizations</span>
                </div>

                <div className="flex items-center gap-2.5 text-navy-950 font-sans font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-brand-mustard shrink-0" />
                  <span>Custom Modular Interiors</span>
                </div>

                <div className="flex items-center gap-2.5 text-navy-950 font-sans font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-brand-mustard shrink-0" />
                  <span>Property Valuation &amp; Assessment</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-blue text-white text-xs font-semibold hover:bg-navy-950 transition-all shadow-md group"
                >
                  <span>Learn More About My Space</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </ScrollReveal>

            {/* Right Column: Asymmetric 4-Image Staggered Grid */}
            <ScrollReveal direction="left" duration={0.7} delay={0.15} className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5 items-start">
              <div className="flex flex-col gap-4 sm:gap-5 pt-8 sm:pt-12">
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border-2 border-slate-100 bg-slate-100 aspect-[3/4] group">
                  <img
                    src="/images/company/real-project-83.jpeg"
                    alt="Turnkey Architectural Construction Bangalore"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border-2 border-slate-100 bg-slate-100 aspect-[4/3] group">
                  <img
                    src="/images/company/showroom-3.jpeg"
                    alt="Bespoke Interiors & Millwork Bangalore"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/30 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              <div className="flex flex-col gap-4 sm:gap-5">
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border-2 border-slate-100 bg-slate-100 aspect-[4/3] group">
                  <img
                    src="/images/company/real-project-54.jpeg"
                    alt="Precision Engineering & Fitouts"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/30 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border-2 border-slate-100 bg-slate-100 aspect-[3/4] group">
                  <img
                    src="/images/company/real-project-62.jpeg"
                    alt="Bespoke Residential Villa Construction & Architecture"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </ScrollReveal>

          </div>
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
              <div className="flex items-center gap-2 text-brand-blue text-xs font-semibold uppercase tracking-wider">
                <Home className="w-4 h-4 text-brand-blue" />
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
                  className="inline-flex items-center gap-2 text-xs font-bold text-brand-blue hover:text-navy-950 uppercase tracking-wider transition-colors group"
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

      {/* ============================================================
          7. IMAGE-BASED BANNER CTA (BEFORE FOOTER)
      ============================================================ */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-navy-950">
        <div
          className="absolute inset-0 pointer-events-none bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/company/real-project-62.jpeg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none bg-gradient-to-r from-navy-950/95 via-navy-950/85 to-navy-950/65"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl space-y-6">
            <div className="flex items-center gap-3 text-brand-mustard-light text-xs font-bold uppercase tracking-widest">
              <span className="w-8 h-[2px] bg-brand-mustard inline-block shrink-0" />
              <span>Start Your Project With Us</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              Ready to Build Your Dream Space in Bengaluru?
            </h2>

            <p className="text-base sm:text-lg text-slate-200 font-sans leading-relaxed">
              Get a transparent BOQ estimate, 2D/3D architectural consultation, and milestone-backed execution plan from our engineering team.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-brand-mustard hover:bg-brand-mustard-dark text-white text-sm font-semibold shadow-lg shadow-brand-mustard/25 active:scale-[0.98] transition-all"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="tel:+919686114330"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-md border border-white/25 active:scale-[0.98] transition-all"
              >
                <span>Call +91 96861 14330</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
