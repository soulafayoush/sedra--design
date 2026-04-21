'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Box,
  PenTool,
  Layers,
  Monitor,
  Palette,
  FileText,
} from 'lucide-react'

const skills = [
  {
    name: '3D Max',
    category: '3D Modeling',
    description: 'Creating detailed 3D models and immersive interior scenes with precision and artistic detail.',
    icon: Box,
    level: 90,
  },
  {
    name: 'Corona Renderer',
    category: 'Rendering',
    description: 'Producing photorealistic renders with accurate lighting, materials, and atmospheric effects.',
    icon: Monitor,
    level: 88,
  },
  {
    name: 'Revit',
    category: 'BIM Design',
    description: 'Building Information Modeling for comprehensive architectural planning and documentation.',
    icon: Layers,
    level: 85,
  },
  {
    name: 'AutoCAD',
    category: 'Technical Drawing',
    description: 'Precise 2D drafting and technical drawings for floor plans, sections, and construction details.',
    icon: PenTool,
    level: 87,
  },
  {
    name: 'Photoshop',
    category: 'Post-Production',
    description: 'Professional post-processing and compositing for polished visual presentations.',
    icon: Palette,
    level: 82,
  },
  {
    name: 'ICDL',
    category: 'IT Skills',
    description: 'International Computer Driving License — proficiency in office applications, file management, and digital tools.',
    icon: FileText,
    level: 90,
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

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-sand/50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-20 text-center"
        >
          <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Expertise</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light mt-3 mb-4 tracking-tight">
            Skills & Tools
          </h2>
          <div className="section-divider mx-auto" />
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {skills.map((skill) => {
            const Icon = skill.icon
            return (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative p-6 sm:p-8 bg-card border border-gold/15 hover:border-gold/40 transition-all duration-500"
              >
                {/* Category */}
                <span className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-gold/70 font-medium">
                  {skill.category}
                </span>

                {/* Icon & Name */}
                <div className="flex items-center gap-3 mt-3 mb-3">
                  <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-gold/8 flex items-center justify-center group-hover:bg-gold/15 transition-colors">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-gold" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-light tracking-tight">{skill.name}</h3>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                  {skill.description}
                </p>

                {/* Progress Bar */}
                <div className="mt-auto">
                  <div className="flex justify-between mb-2">
                    <span className="text-[10px] sm:text-xs text-muted-foreground/70">Proficiency</span>
                    <span className="text-[10px] sm:text-xs text-gold font-medium">{skill.level}%</span>
                  </div>
                  <div className="h-1 bg-sand rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-espresso via-gold to-gold-light rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
