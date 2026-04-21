'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Home, Building2, Box, MessageSquare } from 'lucide-react'

const services = [
  {
    icon: Home,
    title: 'Residential Design',
    description: 'Transforming houses into homes with personalized interior solutions. From living rooms to bedrooms, every space is crafted to reflect your unique lifestyle and aesthetic preferences, drawing inspiration from the natural world.',
    features: ['Space Planning', 'Furniture Selection', 'Color Consultation'],
  },
  {
    icon: Building2,
    title: 'Commercial Design',
    description: 'Creating impactful commercial environments that enhance brand identity and customer experience. Offices, restaurants, and retail spaces designed for both beauty and functionality with meticulous attention to detail.',
    features: ['Brand Integration', 'Traffic Flow', 'Accessibility'],
  },
  {
    icon: Box,
    title: '3D Visualization',
    description: 'Bringing design concepts to life through photorealistic 3D renders. Clients can visualize their finished space before a single piece of furniture is moved, ensuring complete satisfaction with every element.',
    features: ['Photorealistic Renders', 'Virtual Walkthroughs', 'Material Simulation'],
  },
  {
    icon: MessageSquare,
    title: 'Design Consultation',
    description: 'Expert guidance for those who need professional direction. Whether you are starting from scratch or refreshing an existing space, personalized advice tailored to your vision and budget is provided.',
    features: ['Needs Assessment', 'Budget Planning', 'Style Guidance'],
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-20"
        >
          <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
            What I Offer
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light mt-3 mb-4 tracking-tight">
            Services
          </h2>
          <div className="section-divider" />
          <p className="text-sm sm:text-base text-muted-foreground mt-6 max-w-2xl leading-relaxed">
            From initial concept to final execution, I offer comprehensive interior design services
            tailored to transform spaces into experiences that inspire and delight.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 gap-6 sm:gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="group relative p-6 sm:p-8 bg-card border border-gold/15 hover:border-gold/40 transition-all duration-500"
              >
                {/* Icon */}
                <div className="h-14 w-14 rounded-xl bg-gold/8 flex items-center justify-center mb-5 group-hover:bg-gold/15 group-hover:scale-110 transition-all duration-500">
                  <Icon className="h-7 w-7 text-gold" />
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-light tracking-tight mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-[11px] px-3 py-1 bg-sand text-espresso/70 tracking-wider"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Gold line accent */}
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-gold to-gold-light group-hover:w-full transition-all duration-700" />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
