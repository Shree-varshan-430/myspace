'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { StaggerContainer, StaggerItem } from '@/components/ui/ScrollReveal';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Home,
  Building2,
  Compass,
  Sparkles,
  FileCheck2
} from 'lucide-react';

export interface CoreServiceItem {
  id: string;
  title: string;
  slug: string;
  category: 'Build' | 'Design' | 'Assess';
  iconType: 'home' | 'building' | 'compass' | 'sparkles' | 'valuation';
  image: string;
  description: string;
}

export const coreServicesData: CoreServiceItem[] = [
  {
    id: 'residential-construction',
    title: 'Turnkey Residential Construction',
    slug: 'house-construction-bangalore',
    category: 'Build',
    iconType: 'home',
    image: '/images/company/turnkey-house-hero.jpeg',
    description: 'End-to-end house construction from foundation to finish with locked BOQ pricing, IS-standard civil quality, and zero cost escalations across Bengaluru.'
  },
  {
    id: 'commercial-construction',
    title: 'Commercial & Civil Construction',
    slug: 'commercial-construction-bangalore',
    category: 'Build',
    iconType: 'building',
    image: '/images/company/showroom-2.jpeg',
    description: 'Commercial office complexes, retail showrooms, industrial sheds, and civil contracting engineered for long-term durability and BBMP compliance.'
  },
  {
    id: 'architectural-drawing',
    title: 'Architectural Drawing & 3D Design',
    slug: 'architectural-drawing-bangalore',
    category: 'Design',
    iconType: 'compass',
    image: '/images/company/real-project-83.jpeg',
    description: 'Vastu-compliant 2D floor plans, photorealistic 3D elevations, and complete structural working blueprints optimized for natural light and ventilation.'
  },
  {
    id: 'interior-design',
    title: 'Bespoke Modular Interiors',
    slug: 'interior-design-bangalore',
    category: 'Design',
    iconType: 'sparkles',
    image: '/images/company/interior-design-hero.jpeg',
    description: 'Custom modular kitchens, floor-to-ceiling wardrobes, designer false ceilings, and premium factory-finished joinery tailored to your lifestyle.'
  },
  {
    id: 'property-valuation',
    title: 'Property & Asset Valuation',
    slug: 'property-valuation-bangalore',
    category: 'Assess',
    iconType: 'valuation',
    image: '/images/company/real-project-75.jpeg',
    description: 'Government-approved valuation reports for residential villas, vacant plots, commercial buildings, bank loans, visa solvency, and capital gains tax.'
  }
];

function renderServiceIcon(type: CoreServiceItem['iconType']) {
  switch (type) {
    case 'home':
      return <Home className="w-5 h-5" />;
    case 'building':
      return <Building2 className="w-5 h-5" />;
    case 'compass':
      return <Compass className="w-5 h-5" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5" />;
    case 'valuation':
    default:
      return <FileCheck2 className="w-5 h-5" />;
  }
}

export default function ServicesCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

      // Estimate active index based on scroll position
      const cardWidth = 360;
      const index = Math.round(scrollLeft / cardWidth);
      setActiveIndex(Math.min(Math.max(index, 0), coreServicesData.length - 1));
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      checkScroll();
      el.addEventListener('scroll', checkScroll, { passive: true });
      window.addEventListener('resize', checkScroll);
      return () => {
        el.removeEventListener('scroll', checkScroll);
        window.removeEventListener('resize', checkScroll);
      };
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth > 768 ? clientWidth * 0.75 : clientWidth * 0.9;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const scrollToIndex = (index: number) => {
    if (scrollRef.current) {
      const cards = scrollRef.current.querySelectorAll('.service-carousel-card');
      if (cards[index]) {
        cards[index].scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'start',
        });
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Centered Editorial Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center justify-center gap-2 text-brand-mustard-dark text-xs font-semibold uppercase tracking-wider">
          <Building2 className="w-4 h-4 text-brand-mustard" />
          <span>Our Core Services</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-navy-950 tracking-tight leading-[1.15]">
          Engineering, Design &amp; Valuation Under One Roof
        </h2>
        <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed max-w-2xl mx-auto">
          Specialized solutions designed and delivered with single-point engineering accountability across Bengaluru.
        </p>
      </div>

      {/* 3 in First Row, 2 Centered in Second Row */}
      <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 pt-2">
        {coreServicesData.map((service, index) => {
          const colClass =
            index === 3
              ? 'lg:col-span-2 lg:col-start-2'
              : index === 4
              ? 'lg:col-span-2 lg:col-start-4'
              : 'lg:col-span-2';

          return (
            <StaggerItem key={service.id} className={colClass}>
              <Link
                href={`/services/${service.slug}`}
                className="relative block aspect-[4/3] overflow-hidden bg-slate-100 group shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Overlapping White Label Box in Bottom-Left Corner */}
                <div className="absolute bottom-0 left-0 bg-white px-5 py-3.5 pr-6 max-w-[88%] shadow-sm border-t-2 border-transparent group-hover:border-brand-mustard transition-colors">
                  <h3 className="text-sm sm:text-base font-semibold text-navy-950 group-hover:text-brand-mustard-dark transition-colors leading-snug">
                    {service.title}
                  </h3>
                </div>
              </Link>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      <div className="flex justify-center pt-2">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-brand-mustard text-white text-xs font-semibold hover:bg-brand-mustard-dark transition-colors shadow-sm"
        >
          <span>View All Services</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
