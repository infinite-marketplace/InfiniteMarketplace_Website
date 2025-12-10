import { Button } from "./ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

import uxUiDesign from "@/assets/hero-slides/ux-ui-design.png";
import aiFaceDetection from "@/assets/hero-slides/ai-face-detection.png";
import gamingPortal from "@/assets/hero-slides/gaming-portal.png";
import intrusionDetection from "@/assets/hero-slides/intrusion-detection.png";
import dataAnalytics from "@/assets/hero-slides/data-analytics.png";

const heroSlides = [
  { image: uxUiDesign, alt: "UX to UI Design Workflow", tagline: "We Deliver Stunning UX/UI Experiences" },
  { image: aiFaceDetection, alt: "AI Facial Recognition System", tagline: "We Deliver AI Recognition Portals" },
  { image: gamingPortal, alt: "Gaming Portal Dashboard", tagline: "We Deliver Gaming Solutions" },
  { image: intrusionDetection, alt: "Security Intrusion Detection", tagline: "We Deliver Security Systems" },
  { image: dataAnalytics, alt: "Data Analytics Dashboard", tagline: "We Deliver Data Science Solutions" },
];

const Hero = () => {
  const plugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );

  return (
    <section className="relative min-h-screen flex items-center bg-background pt-20">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Transforming Businesses With{" "}
              <span className="text-primary">Intelligent IT Solutions</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Empowering global businesses with next-generation AI, software development, and digital transformation services.
            </p>

            <div className="space-y-4">
              <Button
                size="lg" 
                className="fill-button bg-primary hover:bg-primary/90 text-lg px-8 py-6"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span>Get in Touch →</span>
              </Button>
              <p className="text-sm text-muted-foreground">
                Starting at only <span className="font-semibold text-foreground">$50/hr</span> — custom solutions tailored to your goals.
              </p>
            </div>
          </div>

          {/* Right Content - Image Carousel */}
          <div className="animate-scale-in">
            <Carousel
              plugins={[plugin.current]}
              className="w-full"
              opts={{
                align: "start",
                loop: true,
              }}
            >
              <CarouselContent>
              {heroSlides.map((slide, index) => (
                  <CarouselItem key={index}>
                    <div className="space-y-4">
                      {/* Tagline above image */}
                      <div className="text-center">
                        <span className="inline-block bg-primary/90 backdrop-blur-sm text-primary-foreground px-4 py-2 rounded-lg text-sm md:text-base font-semibold animate-fade-in shadow-lg">
                          {slide.tagline}
                        </span>
                      </div>
                      {/* Image */}
                      <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/50">
                        <img
                          src={slide.image}
                          alt={slide.alt}
                          className="w-full h-auto object-cover aspect-video"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
            
            {/* Slide indicators */}
            <div className="flex justify-center gap-2 mt-4">
              {heroSlides.map((_, index) => (
                <div
                  key={index}
                  className="w-2 h-2 rounded-full bg-primary/40"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .bg-grid-pattern {
          background-image: 
            linear-gradient(to right, hsl(var(--grid-line)) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(var(--grid-line)) 1px, transparent 1px);
          background-size: 50px 50px;
        }
      `}</style>
    </section>
  );
};

export default Hero;
