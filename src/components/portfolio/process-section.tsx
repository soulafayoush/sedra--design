'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { MessageCircle, Lightbulb, Monitor, PenTool, CheckCircle2 } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Consultation',
    description: 'We begin with an in-depth conversation to understand your vision, lifestyle, preferences, and budget. This is where your dream space starts taking shape through collaborative dialogue.',
  },
  {
    number: '02',
    icon: Lightbulb,
    title: 'Concept Development',
    description: 'Based on our consultation, I develop mood boards, color palettes, and preliminary design concepts. This creative phase explores multiple directions to find the perfect match for your aesthetic.',
  },
  {
    number: '03',
    icon: Monitor,
    title: '3D Visualization',
    description: 'Your design comes alive through photorealistic 3D renders created with professional tools like 3D Max and Corona Renderer. See exactly how your space will look before any work begins.',
  },
  {
    number: '04',
    icon: PenTool,
    title: 'Refinement',
    description: 'We review the 3D visuals together and refine every detail — from furniture placement to lighting and material selection. Your feedback shapes the final design until it feels perfect.',
  },
  {
    number: '05',
    icon: CheckCircle2,
    title: 'Final Delivery',
    description: 'The complete design package is delivered with detailed documentation, technical drawings, material specifications, and all files needed for implementation by contractors.',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export function ProcessSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="process" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-sand/50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-20 text-center"
        >
          <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
            How I Work
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light mt-3 mb-4 tracking-tight">
            Design Process
          </h2>
          <div className="section-divider mx-auto" />
          <p className="text-sm sm:text-base text-muted-foreground mt-6 max-w-2xl mx-auto leading-relaxed">
            A structured yet creative approach that transforms your vision into reality, ensuring
            every detail is considered and every expectation is met.
          </p>
        </motion.div>

        {/* Process Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {steps.map((step, index) => {
            const Icon = step.icon
            const isLast = index === steps.length - 1
            return (
              <motion.div
                key={step.number}
                variants={itemVariants}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className={`group relative p-6 sm:p-8 bg-card border border-gold/15 hover:border-gold/40 transition-all duration-500 ${
                  isLast ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                {/* Step Number */}
                <span className="text-4xl sm:text-5xl font-extralight text-gold/10 absolute top-4 right-4 sm:top-6 sm:right-6">
                  {step.number}
                </span>

                {/* Icon */}
                <div className="h-12 w-12 rounded-lg bg-gold/8 flex items-center justify-center mb-5 group-hover:bg-gold/15 transition-colors">
                  <Icon className="h-6 w-6 text-gold" />
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-light tracking-tight mb-3">{step.title}</h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-espresso via-gold to-gold-light group-hover:w-full transition-all duration-700" />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
