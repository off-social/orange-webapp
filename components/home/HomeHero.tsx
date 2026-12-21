"use client";

import HeroCarousel, { type HeroSlide } from "@/components/hero/HeroCarousel";
import SlideFabpro2i from "@/components/hero/SlideFabpro2i";
import SlidePositionPro from "@/components/hero/SlidePositionPro";
import SlideRocket from "@/components/hero/SlideRocket";

/**
 * Home page hero: a poster carousel at the shared hero size, cycling the
 * Position Pro, Rocket and FabPro 2i slides. The Position Pro poster carries
 * its own copy in the artwork and links to the product page.
 */
export default function HomeHero() {
  const slides: HeroSlide[] = [
    {
      render: ({ isClone }) => <SlidePositionPro isClone={isClone} />,
    },
    {
      render: ({ isClone }) => (
        <SlideRocket headingComponent={isClone ? "p" : "h1"} />
      ),
    },
    { render: () => <SlideFabpro2i /> },
  ];

  return <HeroCarousel slides={slides} />;
}
