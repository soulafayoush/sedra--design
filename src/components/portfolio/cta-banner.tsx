'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

export function CtaBanner() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto bg-charcoal text-foreground p-8 sm:p-12 md:p-16 text-center relative overflow-hidden"
      >
        {/* Decorative gold line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent" />

        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="text-gold text-xs tracking-[0.3em] uppercase font-medium"
        >
          Ready to Start?
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mt-4 mb-4 tracking-tight"
        >
          Let&apos;s Create Something
          <br />
          <span className="text-gold">Beautiful Together</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-sm sm:text-base text-gold/60 max-w-xl mx-auto mb-8 leading-relaxed"
        >
          Whether it&apos;s a complete interior transformation, a furniture collection, or a brand
          identity project — I&apos;m ready to bring your vision to life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-charcoal text-xs sm:text-sm tracking-widest uppercase hover:bg-gold-light transition-all duration-300 font-medium"
          >
            Start a Project
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="mailto:sedra.ayoush2@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 border border-gold/30 text-gold/80 text-xs sm:text-sm tracking-widest uppercase hover:border-gold hover:text-gold transition-all duration-300"
          >
            sedra.ayoush2@gmail.com
          </a>
        </motion.div>

        {/* Bottom decorative */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent" />
      </motion.div>
    </section>
  )
}
