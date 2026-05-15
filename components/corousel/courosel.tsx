"use client"

import React, { useCallback, useRef } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"

export default function MyCarousel() {
  const autoplayRef = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false })
  )

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true },
    [autoplayRef.current]
  )

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext()
  }, [emblaApi])

  const slides = [
    {
      quote: "Salemate helped us close 40% more deals in the first quarter.",
      name: "Alex Kim",
      role: "Head of Sales, Veritas Inc.",
      initials: "AK",
    },
    {
      quote: "Our pipeline is finally organized. The team loves it.",
      name: "Sarah Lee",
      role: "Growth Lead, Nova",
      initials: "SL",
    },
    {
      quote: "Simple, fast, and actually useful. Rare combo.",
      name: "David Cole",
      role: "Founder, Startly",
      initials: "DC",
    },
  ]

  return (
    <div
      className="relative text-white"
      onMouseEnter={() => autoplayRef.current.stop()}
      onMouseLeave={() => autoplayRef.current.play()}
    >
      {/* Viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, index) => (
            <div key={index} className="flex-[0_0_100%] px-2">
              <blockquote className="text-xl font-medium leading-relaxed mb-6">
                "{slide.quote}"
              </blockquote>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center text-sm font-medium">
                  {slide.initials}
                </div>
                <div>
                  <p className="text-sm font-medium">{slide.name}</p>
                  <p className="text-gray-400 text-xs">{slide.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <button
        onClick={scrollPrev}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 rounded-full w-8 h-8"
      >
        ‹
      </button>

      <button
        onClick={scrollNext}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 rounded-full w-8 h-8"
      >
        ›
      </button>
    </div>
  )
}