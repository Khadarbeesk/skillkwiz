
"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  title: string;
  backgroundImage: string;
  alt: string;
  centered?: boolean;
}

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: CarouselSlide[] = [
    {
      title: "Skill Assessment",
      backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
      alt: "Skill Assessment background",
    },
    {
      title: "Quiz Excellence",
      backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
      alt: "Quiz Excellence background",
    },
    {
      title: "Learning Journey",
      backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
      alt: "Learning Journey background",
    },
    {
      title: "Hiring Simplified",
      backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
      alt: "Hiring Simplified background",
      centered: true,
    },
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="relative">
      {/* Carousel viewport: reference uses 100vh */}
      <div className="w-full h-screen overflow-hidden">
        <div className="w-full h-full">
          <div className="relative overflow-hidden rounded-xl bg-white h-full">

            {/* Slides */}
            <div className="relative h-full w-full">
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 w-full h-full transition-all duration-500 ease-in-out ${
                    index === currentSlide
                      ? "opacity-100 translate-x-0"
                      : index < currentSlide
                        ? "opacity-0 -translate-x-full"
                        : "opacity-0 translate-x-full"
                  }`}
                  aria-hidden={index !== currentSlide}
                >
                  {/* Background image */}
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={slide.backgroundImage}
                      alt={slide.alt}
                      fill
                      priority={index === 0}
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Reference heading positioning */}
                  <div className="relative h-full z-10">
                    <h3
                      className={`absolute top-40 text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-yellow-400 bg-clip-text text-transparent ${
                        slide.centered
                          ? "left-1/2 -translate-x-1/2"
                          : "left-4"
                      }`}
                    >
                      {slide.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            {/* Previous button */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md z-10"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-6 w-6 text-[#00418d]" />
            </button>

            {/* Next button */}
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md z-10"
              aria-label="Next slide"
            >
              <ChevronRight className="h-6 w-6 text-[#00418d]" />
            </button>

            {/* Slide indicators */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    index === currentSlide
                      ? "bg-[#f73e5d] w-8"
                      : "bg-white/70"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={
                    index === currentSlide ? "true" : undefined
                  }
                />
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
