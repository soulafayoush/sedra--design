'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { X, ChevronLeft, ChevronRight, ZoomIn, Ruler, Lightbulb, Layers, Palette, FlipHorizontal, Zap, Maximize2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Drawing {
  id: string
  title: string
  subtitle: string
  category: string
  image: string
  icon: React.ElementType
  description: string
}

const drawings: Drawing[] = [
  {
    id: 'before-after-1',
    title: 'Apartment Renovation',
    subtitle: 'Before & After Floor Plan',
    category: 'Before / After',
    image: '/images/tech-before-after-1.png',
    icon: FlipHorizontal,
    description: 'Complete apartment layout transformation — the original cramped partition walls were removed to create an open-plan living space, optimizing natural light flow and circulation between the kitchen, dining, and living areas.',
  },
  {
    id: 'before-after-2',
    title: 'Living Space Redesign',
    subtitle: 'Before & After Layout',
    category: 'Before / After',
    image: '/images/tech-before-after-2.png',
    icon: FlipHorizontal,
    description: 'Residential living space redesign comparing the original compartmentalized layout with the new open-concept design, demonstrating improved spatial flow and furniture arrangement strategies.',
  },
  {
    id: 'furniture-plan',
    title: 'Open-Plan Furniture Layout',
    subtitle: 'Furniture Placement Plan',
    category: 'Floor Plan',
    image: '/images/tech-furniture-plan.png',
    icon: Maximize2,
    description: 'Detailed furniture layout plan for a residential open-plan space, showing precise placement of sofa, dining table, kitchen island, TV unit, and accent chairs with dimensional annotations.',
  },
  {
    id: 'lighting-plan',
    title: 'Recessed Lighting Layout',
    subtitle: 'Reflected Ceiling Plan — Lighting',
    category: 'RCP',
    image: '/images/tech-lighting-plan.png',
    icon: Lightbulb,
    description: 'Comprehensive reflected ceiling lighting plan showing recessed light placement, pendant light locations, chandelier positioning, switch locations, and dimmer zones for flexible ambiance control.',
  },
  {
    id: 'ceiling-plan',
    title: 'Gypsum Ceiling Design',
    subtitle: 'Reflected Ceiling Plan — Details',
    category: 'RCP',
    image: '/images/tech-ceiling-plan.png',
    icon: Layers,
    description: 'Detailed ceiling plan showing gypsum board patterns, cove lighting integration, AC diffuser placement, smoke detector locations, and ceiling material specifications with hatch patterns.',
  },
  {
    id: 'electrical-plan',
    title: 'Electrical Layout',
    subtitle: 'Power & Switch Plan',
    category: 'Electrical',
    image: '/images/tech-electrical-plan.png',
    icon: Zap,
    description: 'Complete electrical layout plan showing outlet placement, light switch positions, electrical panel location, circuit routing, and breaker designations for the entire residential unit.',
  },
  {
    id: 'elevation',
    title: 'Wall Elevation Detail',
    subtitle: 'Interior Wall Section',
    category: 'Elevation',
    image: '/images/tech-elevation.png',
    icon: Ruler,
    description: 'Precise wall elevation drawing showing wainscoting paneling detail, crown molding profile, baseboard specifications, and wall covering materials with dimensional annotations.',
  },
  {
    id: 'material-board-1',
    title: 'Residential Material Selection',
    subtitle: 'Material & Finish Board',
    category: 'Materials',
    image: '/images/tech-material-board-1.png',
    icon: Palette,
    description: 'Curated material board for a luxury residential project featuring marble swatches, wood veneer samples, fabric textiles, paint color palette, and flooring tiles with supplier specifications.',
  },
  {
    id: 'material-board-2',
    title: 'Commercial Material Selection',
    subtitle: 'Material & Finish Board',
    category: 'Materials',
    image: '/images/tech-material-board-2.png',
    icon: Palette,
    description: 'Professional material mood board for a commercial office lobby project, showcasing wood veneer options, marble flooring, leather finishes, brass metal accents, carpet samples, and wall paint selections.',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
}

const categoryColors: Record<string, string> = {
  'Before / After': 'bg-red-500/70',
  'Floor Plan': 'bg-blue-500/70',
  'RCP': 'bg-amber-500/70',
  'Electrical': 'bg-green-500/70',
  'Elevation': 'bg-purple-500/70',
  'Materials': 'bg-pink-500/70',
}

export function TechnicalDrawingsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [selected, setSelected] = useState<Drawing | null>(null)

  const handlePrev = () => {
    if (!selected) return
    const idx = drawings.findIndex((d) => d.id === selected.id)
    setSelected(drawings[(idx - 1 + drawings.length) % drawings.length])
  }

  const handleNext = () => {
    if (!selected) return
    const idx = drawings.findIndex((d) => d.id === selected.id)
    setSelected(drawings[(idx + 1) % drawings.length])
  }

  return (
    <section id="technical" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-card/50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16"
        >
          <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Design Process</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light mt-3 mb-4 tracking-tight">
            Technical Drawings
          </h2>
          <div className="section-divider" />
          <p className="text-sm sm:text-base text-muted-foreground mt-6 max-w-3xl leading-relaxed">
            Behind every beautiful 3D render lies a rigorous technical process. From initial survey measurements and 
            before/after floor plan comparisons to reflected ceiling plans, electrical layouts, and curated material 
            boards — each project follows a complete design workflow using AutoCAD and architectural drafting standards.
          </p>
        </motion.div>

        {/* Drawing Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {drawings.map((drawing) => {
            const Icon = drawing.icon
            const colorClass = categoryColors[drawing.category] || 'bg-gold/70'
            return (
              <motion.div
                key={drawing.id}
                variants={itemVariants}
                className="group cursor-pointer break-inside-avoid"
                onClick={() => setSelected(drawing)}
              >
                <div className="relative overflow-hidden bg-white border border-gold/15 hover:border-gold/40 transition-all duration-500 rounded-sm shadow-sm hover:shadow-lg">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
                    <img
                      src={drawing.image}
                      alt={drawing.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Category Badge */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className={`text-[10px] sm:text-xs tracking-[0.15em] uppercase px-2.5 py-1 ${colorClass} text-white font-medium`}>
                        {drawing.category}
                      </span>
                    </div>
                    {/* Zoom overlay */}
                    <div className="absolute inset-0 bg-espresso/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                      <ZoomIn className="h-8 w-8 text-white/80" />
                    </div>
                  </div>
                  {/* Info */}
                  <div className="p-4 sm:p-5">
                    <div className="flex items-start gap-3">
                      <div className="h-9 w-9 rounded-md bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon className="h-4 w-4 text-gold" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-base font-medium text-foreground mb-0.5 truncate">
                          {drawing.title}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-muted-foreground tracking-wider uppercase">
                          {drawing.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Drawing Count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center text-xs text-muted-foreground/50 mt-10 tracking-wider"
        >
          {drawings.length} technical drawings
        </motion.p>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
            onClick={() => setSelected(null)}
          >
            <div className="absolute inset-0 bg-espresso/95 backdrop-blur-sm" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative bg-white max-w-5xl w-full max-h-[92vh] overflow-y-auto rounded-lg shadow-2xl z-10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 z-20 h-9 w-9 rounded-full bg-espresso/50 hover:bg-espresso/70 text-white"
              >
                <X className="h-4 w-4" />
              </Button>

              {/* Image */}
              <div className="relative w-full bg-gray-100">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full object-contain max-h-[55vh]"
                />
                <div className="absolute top-3 left-3 z-10">
                  <span className={`text-[10px] sm:text-xs tracking-[0.15em] uppercase px-2.5 py-1 ${categoryColors[selected.category] || 'bg-gold/70'} text-white font-medium`}>
                    {selected.category}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="p-5 sm:p-6 md:p-8">
                <div className="flex items-start gap-3 mb-4">
                  <div className="h-10 w-10 rounded-md bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <selected.icon className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-light tracking-tight">
                      {selected.title}
                    </h3>
                    <p className="text-xs text-muted-foreground tracking-wider uppercase mt-0.5">
                      {selected.subtitle}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {selected.description}
                </p>

                {/* Tools used */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {['AutoCAD', '3D Max', 'Revit'].map((tool) => (
                    <span
                      key={tool}
                      className="text-[11px] px-3 py-1.5 border border-gold/25 bg-gold/5 text-gold tracking-wider"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between pt-4 border-t border-gold/10">
                  <span className="text-[11px] text-muted-foreground/50">
                    {drawings.findIndex((d) => d.id === selected.id) + 1} / {drawings.length}
                  </span>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-gold/30 text-gold hover:bg-gold/10 h-9"
                      onClick={(e) => { e.stopPropagation(); handlePrev() }}
                    >
                      <ChevronLeft className="h-4 w-4 mr-1" />
                      <span className="hidden sm:inline">Prev</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-gold/30 text-gold hover:bg-gold/10 h-9"
                      onClick={(e) => { e.stopPropagation(); handleNext() }}
                    >
                      <span className="hidden sm:inline">Next</span>
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
