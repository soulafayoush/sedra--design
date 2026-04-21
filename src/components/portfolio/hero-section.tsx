'use client'

import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Ken Burns */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src="/images/resort-lobby.jpg"
          alt="Luxury Interior Design"
          className="w-full h-full object-cover scale-110 origin-center"
          animate={{
            scale: [1.1, 1.2, 1.1],
            x: [0, 20, 0],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 25,
            ease: 'linear',
            repeat: Infinity,
            repeatType: 'loop',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/70 via-espresso/50 to-espresso/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-4 sm:mb-6"
        >
          <span className="inline-block text-gold text-xs sm:text-sm tracking-[0.3em] uppercase border border-gold/30 px-4 sm:px-6 py-2 sm:py-3">
            Interior Design Portfolio
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light text-white mb-4 sm:mb-6 tracking-tight"
        >
          Sedra
          <br />
          <span className="font-extralight text-gold/90">Abd Al Salam</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-base sm:text-lg md:text-xl text-white/70 font-light tracking-wider mb-8 sm:mb-12"
        >
          Interior Designer &bull; 3D Visualization Artist &bull; Fashion Brand Founder
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
        >
          <a
            href="#portfolio"
            className="px-6 sm:px-8 py-3 sm:py-4 bg-gold text-charcoal text-xs sm:text-sm tracking-widest uppercase hover:bg-gold-light transition-all duration-300 font-medium"
          >
            View Portfolio
          </a>
          <a
            href="#contact"
            className="px-6 sm:px-8 py-3 sm:py-4 border border-white/30 text-white text-xs sm:text-sm tracking-widest uppercase hover:border-gold hover:text-gold transition-all duration-300"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-5 w-5 text-gold/60" />
        </motion.div>
      </motion.div>
    </section>
  )
}
