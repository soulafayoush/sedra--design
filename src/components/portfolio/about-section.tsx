'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Sparkles, Palette, Award } from 'lucide-react'

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-20"
        >
          <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">About Me</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light mt-3 mb-4 tracking-tight">
            Creative Vision
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Bio Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              I am Sedra Abd Al Salam Ayoush, a passionate interior designer dedicated to creating
              spaces that blend aesthetic beauty with functional living. My approach combines
              technical precision with artistic sensibility, drawing from my background in both
              interior design and fashion to deliver unique, personalized environments for every client.
              Each project I undertake is a canvas where light, texture, and form converge to tell a story.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              With expertise in industry-leading software including 3D Max, Revit, AutoCAD, and
              Corona Renderer, I bring design concepts to life through stunning photorealistic
              visualizations. My designs emphasize the interplay of light, texture, and form,
              creating interiors that feel both luxurious and inviting. I believe that great design
              is invisible — it simply makes you feel at home.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              Beyond interior design, I am the founder of Stratus Store, a fashion and lifestyle
              brand that reflects my philosophy of understated elegance. This dual passion for
              fashion and interiors allows me to approach each project with a unique perspective,
              understanding how textiles, colors, and materials interact across different design disciplines.
            </p>
          </motion.div>

          {/* Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid sm:grid-cols-3 gap-4 sm:gap-6 pt-10 sm:pt-14"
          >
            <div className="p-5 sm:p-6 border border-gold/20 bg-card hover:border-gold/40 transition-all duration-500 group text-center">
              <div className="h-12 w-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-colors">
                <Award className="h-5 w-5 text-gold" />
              </div>
              <p className="text-2xl sm:text-3xl font-light text-gradient-gold mb-1">Bachelor&apos;s</p>
              <p className="text-xs sm:text-sm text-muted-foreground">Interior Design — AIU</p>
              <p className="text-xs text-muted-foreground/70 mt-0.5">GPA: 2.6</p>
            </div>
            <div className="p-5 sm:p-6 border border-gold/20 bg-card hover:border-gold/40 transition-all duration-500 group text-center">
              <div className="h-12 w-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-colors">
                <Palette className="h-5 w-5 text-gold" />
              </div>
              <p className="text-2xl sm:text-3xl font-light text-gradient-gold mb-1">5+</p>
              <p className="text-xs sm:text-sm text-muted-foreground">Software Tools</p>
              <p className="text-xs text-muted-foreground/70 mt-0.5">Mastered</p>
            </div>
            <div className="p-5 sm:p-6 border border-gold/20 bg-card hover:border-gold/40 transition-all duration-500 group text-center">
              <div className="h-12 w-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-colors">
                <Sparkles className="h-5 w-5 text-gold" />
              </div>
              <p className="text-2xl sm:text-3xl font-light text-gradient-gold mb-1">Stratus</p>
              <p className="text-xs sm:text-sm text-muted-foreground">Fashion Brand</p>
              <p className="text-xs text-muted-foreground/70 mt-0.5">Founder & Designer</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
