'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'

const testimonials = [
  {
    name: 'Lina Al-Hassan',
    role: 'Homeowner, Damascus',
    text: 'Sedra transformed our living space beyond what we imagined. Her attention to detail and ability to understand our personal style made the entire experience seamless. The 3D renders were so realistic that the final result matched our expectations perfectly.',
    rating: 5,
  },
  {
    name: 'Rami Al-Shami',
    role: 'Restaurant Owner',
    text: 'Working with Sedra on our restaurant interior was an absolute pleasure. She created an atmosphere that perfectly balances elegance with warmth. Our customers constantly compliment the design, and it has genuinely improved our business.',
    rating: 5,
  },
  {
    name: 'Nour Al-Din',
    role: 'Apartment Renovation Client',
    text: 'The consultation process was incredibly thorough. Sedra took the time to understand our lifestyle, budget, and vision before presenting any designs. Her use of 3D visualization gave us complete confidence in the final result before any work began.',
    rating: 5,
  },
  {
    name: 'Maya Kassis',
    role: 'Office Manager, Tech Startup',
    text: 'Sedra designed our new office space and the result exceeded all expectations. She understood the need for both collaborative zones and quiet focus areas. The modern, clean aesthetic perfectly represents our brand identity.',
    rating: 5,
  },
]

export function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  const testimonial = testimonials[current]

  return (
    <section id="testimonials" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16 text-center"
        >
          <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
            Client Reviews
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light mt-3 mb-4 tracking-tight">
            Testimonials
          </h2>
          <div className="section-divider mx-auto" />
        </motion.div>

        {/* Testimonial Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="bg-card border border-gold/15 p-8 sm:p-12 text-center">
            {/* Quote Icon */}
            <Quote className="h-10 w-10 sm:h-12 sm:w-12 text-gold/15 mx-auto mb-6" />

            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-gold text-gold" />
              ))}
            </div>

            {/* Quote Text */}
            <motion.p
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 italic"
            >
              &ldquo;{testimonial.text}&rdquo;
            </motion.p>

            {/* Author */}
            <div>
              <p className="text-base sm:text-lg font-light tracking-tight">{testimonial.name}</p>
              <p className="text-xs sm:text-sm text-gold/70 mt-1">{testimonial.role}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="h-10 w-10 rounded-full border-gold/20 hover:border-gold/50 hover:bg-gold/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === current ? 'w-8 bg-gold' : 'w-2 bg-gold/20 hover:bg-gold/50'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="h-10 w-10 rounded-full border-gold/20 hover:border-gold/50 hover:bg-gold/10"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
