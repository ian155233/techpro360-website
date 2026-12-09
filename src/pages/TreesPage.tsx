import React from 'react';
import { MomentumScroll } from '../components/MomentumScroll';
import { HeroSection } from '../components/HeroSection';
import { NumbersSection } from '../components/NumbersSection';
import { AncientSection } from '../components/AncientSection';
import { CanopySection } from '../components/CanopySection';
import { CultureFestivalsSection } from '../components/CultureFestivalsSection';
import { GalleryCarouselSection } from '../components/GalleryCarouselSection';
import { CityMapSection } from '../components/CityMapSection';
import { ActSection } from '../components/ActSection';
import { Footer } from '../components/Footer';

export function TreesPage() {
  return (
    <main className="bg-tree-black min-h-screen text-tree-white selection:bg-tree-green selection:text-tree-white">
      <MomentumScroll>
        <HeroSection />
        <NumbersSection />
        <AncientSection />
        <CanopySection />
        <CultureFestivalsSection />
        <GalleryCarouselSection />
        <CityMapSection />
        <ActSection />
        <Footer />
      </MomentumScroll>
    </main>);

}