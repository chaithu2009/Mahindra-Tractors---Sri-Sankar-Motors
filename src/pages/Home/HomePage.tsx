import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MahindraHero } from '../../components/Hero/MahindraHero';
import { MahindraProductShowcase } from '../../components/Showcase/MahindraProductShowcase';
import { MahindraEngineeringScroll } from '../../components/Engineering/MahindraEngineeringScroll';
import { OurTractorsShowcase } from '../../components/OurTractors/OurTractorsShowcase';
import { LegacyShowcase } from '../../components/Legacy/LegacyShowcase';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    const timer = setTimeout(() => ScrollTrigger.refresh(), 350);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="bg-[#050506] text-white">
      {/* 1. SECTION 01 – HOME / OPENING HERO (UNCHANGED) */}
      <MahindraHero />

      {/* 2. SECTION 02 – SHOWROOM (LOGO REVEAL & DUNGRIPALI SHOWROOM ENTRANCE) */}
      <MahindraProductShowcase />

      {/* 3. SECTION 03 – RECONSTRUCTION (SCROLL-DRIVEN MECHANICAL RECONSTRUCTION) */}
      <MahindraEngineeringScroll />

      {/* 4. SECTION 04 – OUR TRACTORS HORIZONTAL SHOWCASE (UNCHANGED) */}
      <OurTractorsShowcase />

      {/* 5. SECTION 05 – LEGACY & LEADERSHIP (UNCHANGED) */}
      <LegacyShowcase />
    </div>
  );
}
