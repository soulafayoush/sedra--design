'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Award, BookOpen } from 'lucide-react'

const timeline = [
  {
    year: 'Present',
    title: "Bachelor's in Interior Design",
    institution: 'Arab International University (AIU)',
    detail: 'GPA: 2.6 — Focused on residential and commercial interior design, 3D visualization, and space planning.',
    icon: GraduationCap,
    type: 'education' as const,
  },
  {
    year: 'Course',
    title: 'Fashion Design',
    institution: 'Professional Certification',
    detail: 'Developed a keen eye for textiles, color theory, and fabric selection that enriches interior design choices.',
    icon: BookOpen,
    type: 'course' as const,
  },
  {
    year: 'Course',
    title: '3D Max Advanced',
    institution: 'With Eng. Yara',
    detail: 'Mastered advanced 3D modeling techniques, complex scene creation, and professional workflow optimization.',
    icon: Award,
    type: 'course' as const,
  },
  {
    year: 'Course',
    title: 'Revit Architecture',
    institution: 'Professional Training',
    detail: 'Comprehensive BIM training for architectural documentation, scheduling, and collaborative project delivery.',
    icon: GraduationCap,
    type: 'course' as const,
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
}

export function EducationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="education" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-sand/50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-20 text-center"
        >
          <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Background</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light mt-3 mb-4 tracking-tight">
            Education & Courses
          </h2>
          <div className="section-divider mx-auto" />
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="relative max-w-3xl mx-auto"
        >
          {/* Vertical Line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-gold/20" />

          {timeline.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative pl-12 sm:pl-20 pb-12 last:pb-0"
              >
                {/* Dot on timeline */}
                <div className="absolute left-2 sm:left-6 top-1 h-5 w-5 rounded-full border-2 border-gold bg-background flex items-center justify-center z-10">
                  <div className="h-2 w-2 rounded-full bg-gold" />
                </div>

                {/* Card */}
                <div className="group p-5 sm:p-6 bg-card border border-gold/15 hover:border-gold/40 transition-all duration-500">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                    <div className="h-8 w-8 rounded-lg bg-gold/8 flex items-center justify-center">
                      <Icon className="h-4 w-4 text-gold" />
                    </div>
                    <span
                      className={`text-[10px] sm:text-xs px-2 sm:px-3 py-1 tracking-wider uppercase font-medium ${
                        item.type === 'education'
                          ? 'bg-gold/10 text-gold'
                          : 'bg-sand text-espresso/70'
                      }`}
                    >
                      {item.type === 'education' ? 'Degree' : item.year}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-light tracking-tight mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gold/70 mb-2">{item.institution}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
