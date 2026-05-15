"use client"

import React, { useCallback, useRef } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import Image from "next/image"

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
      title: "Powerful Dashboard",
      description: "Get a bird's-eye view of your entire sales operation, track revenue, and monitor active deals in real time.",
      image: "/mockups/dashboard.png"
    },
    {
      title: "Visual Sales Pipeline",
      description: "Manage your leads effortlessly with an intuitive Kanban board. Drag, drop, and close more deals.",
      image: "/mockups/pipeline.png"
    },
    {
      title: "Rich Contact Profiles",
      description: "Keep all your customer data in one place with detailed profiles, tags, and communication history.",
      image: "/mockups/contacts.png"
    },
  ]

  return (
    <div
      className="relative text-white w-full max-w-2xl mx-auto"
      onMouseEnter={() => autoplayRef.current.stop()}
      onMouseLeave={() => autoplayRef.current.play()}
    >
      {/* Viewport */}
      <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, index) => (
            <div key={index} className="flex-[0_0_100%] px-4 sm:px-6">
              <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl border border-gray-700/50 overflow-hidden shadow-2xl flex flex-col h-full">
                <div className="relative w-full aspect-16/10 bg-gray-900 shrink-0">
                  <Image 
                    src={slide.image} 
                    alt={slide.title}
                    fill
                    className="object-cover object-top"
                    priority={index === 0}
                  />
                </div>
                <div className="p-6 bg-gray-900/80 flex-1 flex flex-col justify-center">
                  <h3 className="text-xl font-bold mb-2">{slide.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{slide.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <button
        onClick={scrollPrev}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/90 text-xl rounded-full w-10 h-10 flex items-center justify-center backdrop-blur-sm border border-gray-700/50 transition-colors z-10"
        aria-label="Previous slide"
      >
        ‹
      </button>

      <button
        onClick={scrollNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/90 text-xl rounded-full w-10 h-10 flex items-center justify-center backdrop-blur-sm border border-gray-700/50 transition-colors z-10"
        aria-label="Next slide"
      >
        ›
      </button>
    </div>
  )
}