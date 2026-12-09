/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect, useRef, useState } from 'react';
import type { Product } from '../backend/models/Product';
import { CartDrawer } from './components/CartDrawer';
import { CustomCursor } from './components/CustomCursor';
import { ItemModal } from './components/ItemModal';
import { Marquee } from './components/Marquee';
import { Navbar } from './components/Navbar';
import { HeroScrolly } from './templates/HeroScrolly';
import { InteractiveMenu } from './templates/InteractiveMenu';
import { SpotLocation } from './templates/SpotLocation';
import { StoryChaptersScrolly } from './templates/StoryChaptersScrolly';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [customizingProduct, setCustomizingProduct] = useState<Product | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#FDFBF7]">
      <CustomCursor />
      <Navbar onNavigate={scrollToSection} />

      <main>
        <HeroScrolly onExploreMenu={() => scrollToSection('menu')} />
        <Marquee />
        <StoryChaptersScrolly
          onCustomizeProduct={(product) => setCustomizingProduct(product)}
        />
        <InteractiveMenu
          onCustomizeProduct={(product) => setCustomizingProduct(product)}
        />
        <SpotLocation onNavigate={scrollToSection} />
      </main>

      <ItemModal
        product={customizingProduct}
        onClose={() => setCustomizingProduct(null)}
      />
      <CartDrawer />
    </div>
  );
}
