'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect, useCallback } from 'react'
import { Eye, X, ChevronLeft, ChevronRight, Calendar, MapPin, Image } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Project {
  id: string
  title: string
  category: 'Residential' | 'Commercial' | 'Hospitality' | 'Fashion'
  description: string
  details: string
  tools: string[]
  images: string[]
  year: string
  location: string
  client?: string
  area?: string
  graduation?: boolean
}

const projects: Project[] = [
  // ─── Lake Breeze Resort — Graduation Project ──────────────────
  {
    id: 'resort-lobby',
    title: 'Lake Breeze Resort — Lobby & Reception',
    category: 'Commercial',
    description: 'Luxury hotel lobby featuring a marble and wood reception desk, sculptural golden figure, modern ring chandelier, and curved ceiling with marble flooring.',
    details: 'The lobby serves as the grand first impression of the Lake Breeze Resort — a comprehensive graduation project that encompasses the full architectural and interior design of a luxury resort. The reception desk combines marble and warm wood/metal finishes, flanked by sculptural golden art pieces and floral arrangements. A dramatic ring chandelier and spherical light fixture create ambient lighting, while the curved ceiling adds architectural interest. The marble flooring extends throughout, creating a seamless flow into the seating areas beyond. Additional views showcase the reception area from different angles, highlighting the modular gray sofa arrangement with teal and mint accent pillows, as well as the golden statue and floral arrangements that define the elegant atmosphere.',
    tools: ['3D Max', 'Corona Renderer'],
    images: ['/images/resort-lobby.jpg', '/images/resort-lobby-2.jpg', '/images/resort-terrace.jpg', '/images/resort-living.jpg'],
    year: '2025',
    location: 'Damascus, Syria',
    client: 'Graduation Project — AIU',
    area: '200 sqm Lobby',
    graduation: true,
  },
  {
    id: 'resort-dining',
    title: 'Lake Breeze Resort — Restaurant & Café',
    category: 'Commercial',
    description: 'Open-plan indoor dining space with round tables, curved banquettes, and an outdoor terrace with tropical landscaping and mint-green seating.',
    details: 'The restaurant interior features an open-plan layout with a mix of round dining tables and curved upholstered banquettes in sage green. Large glass sliding doors connect the indoor space to the outdoor terrace, blurring the boundary between interior and exterior dining. Light wood chairs with green cushions complement the natural palette, while potted plants bring organic elements into the space. The outdoor terrace extends the dining experience with curved built-in mint-green banquettes, light wood tables, matching chairs, and lush tropical planters, creating a relaxed al fresco dining atmosphere.',
    tools: ['3D Max', 'Corona Renderer'],
    images: ['/images/resort-restaurant.jpg', '/images/resort-terrace-2.jpg'],
    year: '2025',
    location: 'Damascus, Syria',
    client: 'Graduation Project — AIU',
    area: '150 sqm Dining + Terrace',
    graduation: true,
  },
  {
    id: 'resort-outdoor',
    title: 'Lake Breeze Resort — Outdoor Pool & Leisure',
    category: 'Commercial',
    description: 'Resort-style outdoor swimming pool with submerged lounge chairs, poolside kiosk, palm trees, and a multi-level water park complex.',
    details: 'The outdoor leisure area is the centerpiece of the resort experience. The main pool features a curved shallow ledge with beige-cushioned lounge chairs and shaded umbrellas. A unique floating coffee kiosk stands in the water, providing refreshments to guests. Palm trees and manicured landscaping create a tropical atmosphere. A separate multi-level pool complex includes water slides — a yellow spiral slide and a red/white speed slide — curved wooden decks, and additional lounge seating, providing diverse recreational options for guests of all ages.',
    tools: ['3D Max', 'Corona Renderer'],
    images: ['/images/resort-pool.jpg', '/images/resort-bedroom.jpg', '/images/resort-waterpark.jpg', '/images/resort-poolside.jpg', '/images/resort-pool-aerial.jpg'],
    year: '2025',
    location: 'Damascus, Syria',
    client: 'Graduation Project — AIU',
    area: '800 sqm Outdoor',
    graduation: true,
  },
  {
    id: 'resort-exterior',
    title: 'Lake Breeze Resort — Exterior Facade',
    category: 'Commercial',
    description: 'Modern low-rise hotel exterior with clean lines, large glass windows, and a welcoming paved entrance plaza.',
    details: 'The resort exterior features a contemporary single-story design with extensive glass facades that maximize natural light and provide views of the surrounding landscape. The clean architectural lines and neutral material palette create an elegant, understated presence. Two design variations were explored — one with a curved roofline and vertical wood-look accent panels, and another with a flat roof featuring gold trim and uniform window grids. The paved entrance plaza leads guests from the parking area to the main lobby, with landscaping elements softening the transition between the built environment and nature.',
    tools: ['3D Max', 'Corona Renderer', 'AutoCAD'],
    images: ['/images/resort-exterior-1.jpg', '/images/resort-exterior-2.jpg', '/images/resort-site-plan-3d.jpg'],
    year: '2025',
    location: 'Damascus, Syria',
    client: 'Graduation Project — AIU',
    area: 'Full Resort Complex',
    graduation: true,
  },

  // ─── Lake Breeze Resort (Hospitality) ─────────────────────────
  {
    id: 'resort-rooms',
    title: 'Lake Breeze Resort — Guest Rooms & Suite',
    category: 'Hospitality',
    description: 'Modern hotel guest rooms featuring multiple bedroom configurations with tufted headboards, accent walls, a floating vanity, and curated material selections.',
    details: 'The guest room design prioritizes comfort and contemporary elegance across multiple room types. Bedroom configurations include a king bed with a tufted beige headboard and dark wood slat accent wall, an alternative design with an embossed floral wallpaper focal wall and blue ottoman accent, a bed with wall-mounted TV and botanical-themed accent wall, and a vanity area with a two-tone floating console and deep teal blue stool. Each room features marble flooring, layered curtains, dried floral arrangements, and carefully curated artwork, creating a cohesive luxury experience.',
    tools: ['3D Max', 'Corona Renderer'],
    images: ['/images/resort-bedroom-2.jpg', '/images/resort-bedroom-3.jpg', '/images/resort-bedroom-vanity.jpg', '/images/resort-bedroom-4.jpg', '/images/resort-guest-floor-plan.jpg'],
    year: '2025',
    location: 'Damascus, Syria',
    client: 'Graduation Project — AIU',
    area: '45 sqm Suite',
    graduation: true,
  },

  // ─── Abu Roumaneh (Commercial) ────────────────────────────────
  {
    id: 'abu-roumaneh',
    title: 'Abu Roumaneh Building Entrance',
    category: 'Commercial',
    description: 'Grand entrance hall and security reception for a residential building in Abu Roumaneh, Damascus — blending modern minimalism with traditional Damascene architectural elements.',
    details: 'This project involved designing the complete entrance experience for a residential building in the prestigious Abu Roumaneh district. The design centers on a custom curved security desk, flanked by a welcoming guest seating area and a marble staircase. The space is defined by ornate black wrought iron arched gates inspired by traditional Damascene metalwork. Three distinct views show the progression through the space — from the reception area with warm brown desk and exposed brick walls, to the staircase with wooden handrail and light wood flooring. Materials include polished marble floors, honed beige stone walls, white textured brick, and warm walnut wood accents — all chosen to evoke the timeless elegance of Damascus architecture.',
    tools: ['3D Max', 'Corona Renderer', 'AutoCAD'],
    images: ['/images/abu-roumaneh-1.jpg', '/images/abu-roumaneh-2.jpg', '/images/abu-roumaneh-3.jpg'],
    year: '2025',
    location: 'Abu Roumaneh, Damascus',
    client: 'Residential Building',
    area: '45 sqm Entrance Hall',
  },

  // ─── Residential Projects ─────────────────────────────────────
  {
    id: 'modern-residential',
    title: 'Modern Residential Interior',
    category: 'Residential',
    description: 'Contemporary open-concept living and dining spaces featuring warm wood tones, modern furniture, and sophisticated lighting design.',
    details: 'This residential project showcases two distinct living spaces within the same home. The first is an open-concept living/dining area with warm wood flooring, a dining table with wooden chairs, a kitchen area with dark cabinetry, a sculptural yellow pendant light, and abstract wall art — all unified by gray marble flooring. The second is a living room with a light gray sofa, round wooden coffee table, dark wood TV stand, dining area with stools, earthy-toned throw pillows, and an emerald green accent wall visible through a glass partition. Both spaces demonstrate a cohesive design language rooted in modern minimalism with warm, natural materials.',
    tools: ['3D Max', 'Corona Renderer'],
    images: ['/images/residential-dining.jpg', '/images/residential-living.jpg'],
    year: '2024',
    location: 'Damascus, Syria',
    client: 'Private Residence',
    area: '70 sqm Combined',
  },
  {
    id: 'studio-apartment',
    title: 'Studio Apartment — Open Kitchen & Bedroom',
    category: 'Residential',
    description: 'Modern industrial studio apartment featuring an open kitchen with matte white cabinetry, a black granite island, and a glass partition separating the sleeping area.',
    details: 'This studio apartment design embraces modern industrial aesthetics with minimalist influences. The open kitchen features matte white cabinetry with a black polished granite/quartz island countertop and gas cooktop, complemented by black metal pendant lights. The sleeping area is defined by an emerald green accent wall, separated from the kitchen by a glass partition with black metal frame. The exposed concrete walls, large grid-patterned windows, and herringbone wood flooring create an authentic industrial atmosphere, while brass table lamps add warmth and sophistication.',
    tools: ['3D Max', 'Corona Renderer'],
    images: ['/images/studio-apartment.jpg'],
    year: '2024',
    location: 'Damascus, Syria',
    client: 'Private Residence',
    area: '35 sqm Studio',
  },

  // ─── 3D Residential Floor Plans ─────────────────────────────
  {
    id: 'residential-floor-plans',
    title: '3D Residential Floor Plans',
    category: 'Residential',
    description: 'A series of top-down 3D-rendered floor plans for modern residential apartments, showcasing spatial planning, material selection, and furniture layout in photorealistic detail.',
    details: 'This project presents four distinct residential apartment layouts rendered in top-down 3D perspective. Each floor plan features light wood flooring, white marble kitchens with integrated appliances, gray and pastel accent furniture, and outdoor patios or terraces. The plans demonstrate careful space planning — from compact studio layouts with glass partitions to larger two-bedroom apartments with indoor gardens and arched doorways. The 3D rendering approach transforms traditional 2D floor plans into visually rich presentations that help clients immediately understand the spatial qualities, material palette, and furniture arrangements of each design.',
    tools: ['3D Max', 'Corona Renderer', 'AutoCAD'],
    images: ['/images/floor-plan-apartment-1.jpg', '/images/floor-plan-apartment-2.jpg', '/images/floor-plan-apartment-3.jpg', '/images/studio-floor-plan.jpg'],
    year: '2025',
    location: 'Damascus, Syria',
    client: 'Multiple Clients',
    area: 'Various Sizes',
  },

  // ─── AIU University Gate ────────────────────────────────────
  {
    id: 'aiu-university-gate',
    title: 'AIU University — Main Gate Proposal',
    category: 'Commercial',
    description: 'A modern minimalist university gate proposal featuring concrete pillars, metal slats, an integrated security booth, bus stop, and landscaped open campus entrance.',
    details: 'This project presents a design proposal for the main entrance gate of the Arab International University (AIU). The concept centers on a bold rectangular portal formed by two tall dark gray concrete pillars connected by a horizontal overhanging beam, creating a sense of arrival and institutional presence. Adjacent to the gate, a compact security booth with the AIU branding and metal slatted siding provides both functionality and visual interest. The design integrates a covered bus stop with green curved seating, serving the campus community. The surrounding landscape features expansive grassy fields and mature trees, creating an open and welcoming atmosphere that reflects the university\'s modern identity. The absence of physical barriers or fences conveys an inclusive campus culture, while the clean geometric lines communicate professionalism and order.',
    tools: ['3D Max', 'Corona Renderer', 'AutoCAD'],
    images: ['/images/aiu-university-gate.jpg'],
    year: '2025',
    location: 'Damascus, Syria',
    client: 'Arab International University (AIU)',
    area: 'Campus Entrance',
  },

  // ─── Fashion Design ───────────────────────────────────────────
  {
    id: 'fashion-collection',
    title: 'Fashion Design Collection',
    category: 'Fashion',
    description: 'A curated fashion collection featuring a minimalist luxury evening gown and two casual streetwear sets — designed with attention to fabric, silhouette, and modern lifestyle aesthetics.',
    details: 'This fashion design project showcases versatility across different styles. The centerpiece is a sleeveless, high-neck floor-length gown in pale pink/off-white with a smooth stretchy knit/crepe fabric — embodying minimalist luxury and elegance. The streetwear line includes a beige fleece hoodie with subtle monogram paired with cream sweatpants, and a black cotton/fleece hoodie and sweatpants set displayed with white sneakers. Each piece was designed with careful consideration of fabric texture, color coordination, and contemporary fashion trends, shot against clean white studio backgrounds to emphasize form and material quality.',
    tools: ['Photoshop', 'Fashion Illustration'],
    images: ['/images/fashion-gown.jpg', '/images/fashion-streetwear-beige.jpg', '/images/fashion-streetwear-black.jpg'],
    year: '2024',
    location: 'Damascus, Syria',
    client: 'Personal Collection',
  },
  {
    id: 'fashion-design-house',
    title: 'Fashion Design House — Interior Floor Plan',
    category: 'Fashion',
    description: 'A technical architectural floor plan for a multi-functional fashion design house featuring workstations, meeting rooms, material storage, a spiral staircase, and curated lighting design.',
    details: 'This project presents a comprehensive interior layout for a fashion design house — a creative workspace tailored to support the full fashion design workflow. The plan features a sculptural spiral staircase as the central focal point, connecting multiple levels with dramatic vertical circulation. Workstations are clustered for collaborative design work, while private offices and meeting rooms provide focused spaces for client consultations and individual work. The storage area in the lower section incorporates wavy wall panels — a design element that echoes the textures and movement inherent in fashion. A layered lighting scheme with general ambient lighting and accent spotlights highlights the creative zones. The irregular, non-rectilinear layout mixing angular and organic forms creates a dynamic, inspiring environment that balances professionalism with creative energy.',
    tools: ['AutoCAD'],
    images: ['/images/fashion-house-plan.jpg'],
    year: '2025',
    location: 'Damascus, Syria',
    client: 'Concept Project',
  },

  // ─── Office Design ───────────────────────────────────────────
  {
    id: 'office-design',
    title: 'Corporate Office — Interior Design',
    category: 'Commercial',
    description: 'A modern corporate office interior featuring a private executive office, a senior manager workspace with meeting area, and a sophisticated lounge/waiting zone.',
    details: 'This project presents a cohesive modern minimalist corporate office designed for a professional work environment. The private executive office features a low-profile light wood desk with gray base, ergonomic beige chair, and two light gray armchairs for client consultations. Built-in backlit shelving with warm LED strips flanks a large framed artwork, while a decorative 3D wooden world map adds a sophisticated global touch. The senior manager office expands the program with a zoned layout — a desk area with laptop and accessories transitions into an informal seating nook with beige curved armchairs and a sofa, separated by a glass partition that maintains openness while ensuring privacy. A dark wood console table with white abstract sculpture and wall-mounted TV complete the reception zone. The office lounge provides a welcoming waiting area with a long light gray sofa, a wall-mounted wooden cabinet displaying a white horse head sculpture as the artistic centerpiece, and equestrian-themed artwork. All three spaces share a consistent material palette of light wood flooring, matte painted walls in beige and gray, fabric upholstery, glass partitions, and metal accents — creating a unified professional identity throughout the office.',
    tools: ['3D Max', 'Corona Renderer'],
    images: ['/images/office-executive.jpg', '/images/office-manager.jpg', '/images/office-lounge.jpg'],
    year: '2024',
    location: 'Damascus, Syria',
    client: 'Corporate Client',
    area: 'Multi-Room Office Suite',
  },

  // ─── Landscape Design ────────────────────────────────────────
  {
    id: 'landscape-villa',
    title: 'Luxury Villa — Landscape Design',
    category: 'Residential',
    description: 'A comprehensive landscape design for a luxury residential estate featuring themed outdoor zones — a courtyard with fountain, pergola garden, family pool area, basketball court, and landscaped parking.',
    details: 'This project presents the complete landscape architecture for a high-end private villa estate, designed with a contemporary minimalist aesthetic elevated by tropical accents. The main courtyard serves as the entry experience, anchored by a circular water feature with concentric black-and-white rings and a sculptural spiral metal centerpiece, flanked by minimalist white buildings, mature evergreen trees, and purple flowering bougainvillea in raised curvilinear planters. The outdoor living zone features a metal-frame pergola with slatted roof, built-in planter boxes with shrubs, and a hexagonal stone-paver pathway winding through cypress and palm trees. The family recreation area combines a swimming pool with a shaded wooden pergola, a children\'s play zone with trampoline and swing set, and curved concrete retaining walls defining the spaces. A glass-enclosed basketball court provides a dedicated sports amenity surrounded by manicured lawn, palm trees, and modern streetlight poles. The arrival experience includes a landscaped parking area with curved concrete planters, cypress screening trees, and textured pavers. The master site plan ties all zones together — swimming pool with spa, basketball court, paved driveway, orchard grove, pergola, and pavilion — creating a cohesive luxury lifestyle environment.',
    tools: ['3D Max', 'Corona Renderer', 'AutoCAD'],
    images: ['/images/landscape-courtyard-fountain.jpg', '/images/landscape-garden-pergola.jpg', '/images/landscape-pool-playground.jpg', '/images/landscape-basketball-court.jpg', '/images/landscape-parking.jpg', '/images/landscape-master-plan.jpg'],
    year: '2024',
    location: 'Damascus, Syria',
    client: 'Private Villa',
    area: '1-2 Acre Estate',
  },

  // ─── Kindergarten ────────────────────────────────────────────
  {
    id: 'kindergarten',
    title: 'Kindergarten — Architectural Plans',
    category: 'Commercial',
    description: 'A comprehensive set of architectural drawings for a kindergarten/nursery, including a single-story ground plan with playground, a two-story building layout, and a structural section elevation.',
    details: 'This project presents the complete architectural documentation for a kindergarten designed to serve children aged 2 to 6. The ground-floor plan features two classrooms, an office/staff room, and a large central activity zone serving as the main circulation spine connecting all areas. The southern side opens to a spacious enclosed playground equipped with swings, climbing structures, and a merry-go-round — all surrounded by landscaped trees for safety and shade. The two-story plan expands the program with five to six rooms per floor, featuring clustered furniture arrangements for group activities, storage areas, and flexible spaces that can adapt to different educational activities. The section elevation reveals a two-story cross-section with a sloped roof providing shade, a staircase connecting levels, and an exterior play tower area flanked by trees. All plans are labeled with "روضة" (nursery) in Arabic, reflecting the local context and user group.',
    tools: ['AutoCAD'],
    images: ['/images/kindergarten-ground-plan.jpg', '/images/kindergarten-two-story-plan.jpg', '/images/kindergarten-section.jpg'],
    year: '2024',
    location: 'Damascus, Syria',
    client: 'Concept Project',
    area: 'Two-Story Nursery',
  },

  // ─── Seashell Mall ──────────────────────────────────────────
  {
    id: 'seashell-mall',
    title: 'Seashell Mall — Biomimetic Design Concept',
    category: 'Commercial',
    description: 'A biomimetic shopping mall inspired by natural seashells, featuring organic curvilinear forms, spiral circulation, and a seamless integration of architecture and nature.',
    details: 'This concept project explores biomimicry in commercial architecture, drawing inspiration from the organic forms and growth patterns of seashells — particularly the nautilus. The ground-floor site plan reveals an oval, spiraling mall layout contrasted with a rectilinear parking area, where curvilinear landscape elements blur the boundary between the built environment and nature. The building elevation showcases stacked, layered shell-like forms with overlapping curved whorls that create an iconic silhouette — each layer mimicking the incremental growth chambers of a nautilus. The interior section zooms into the circulation core, where curved escalators and a spiral staircase mirror the helical internal structure of shells, all set within a modular structural grid that balances modernist order with organic fluidity. The design language is consistently applied across all scales — from urban site integration to interior spatial experience.',
    tools: ['AutoCAD', '3D Max', 'Sketching'],
    images: ['/images/mall-site-plan.jpg', '/images/mall-elevation.jpg', '/images/mall-interior-section.jpg'],
    year: '2024',
    location: 'Damascus, Syria',
    client: 'Concept Project',
    area: 'Multi-Level Mall Complex',
  },

  // ─── Technical Drawings ───────────────────────────────────────
  {
    id: 'technical-documentation',
    title: 'Technical Documentation — Resort & Residential',
    category: 'Commercial',
    description: 'Comprehensive technical drawings including site plans, elevations, floor plans, and furniture orthographic projections for the Lake Breeze Resort and residential projects.',
    details: 'This collection of technical drawings represents the complete documentation phase for the resort and residential projects. It includes monochromatic architectural site plans showing building layouts, landscaping, and water features; residential resort master plan elevations displaying bungalow arrangements and spacing; apartment floor plans with detailed room layouts labeled in Arabic; and furniture orthographic projections with plan, front elevation, and side elevation views annotated with quantities. These drawings demonstrate proficiency in AutoCAD technical drafting, architectural documentation standards, and construction-level detail.',
    tools: ['AutoCAD'],
    images: ['/images/tech-site-elevation.jpg', '/images/tech-resort-elevation.jpg', '/images/tech-site-plan.jpg', '/images/tech-floor-plans.jpg', '/images/tech-furniture-detail.jpg', '/images/tech-hotel-plan.jpg', '/images/tech-restaurant-plan.jpg', '/images/tech-commercial-plan.jpg', '/images/tech-master-plan.jpg'],
    year: '2025',
    location: 'Damascus, Syria',
    client: 'Graduation Project — AIU',
    area: 'Multiple Projects',
    graduation: true,
  },

  // ─── Furniture Design ───────────────────────────────────────
  {
    id: 'chair-design',
    title: 'Mid-Century Modern Armchair — Furniture Design',
    category: 'Residential',
    description: 'A mid-century modern-inspired armchair featuring curved wooden armrests, tapered dark walnut legs with brass caps, and light gray textured upholstery.',
    details: 'This furniture design project presents a comprehensive chair design process — from technical orthogonal drawings to photorealistic 3D renderings. The armchair embodies mid-century modern aesthetics with a curved, organic silhouette defined by flowing wooden armrests that wrap around the seat, creating a sculptural and welcoming form. The frame and four tapered legs are crafted from dark walnut wood, complemented by polished brass metal caps on each leg tip that add a refined touch of luxury. The seat and backrest are upholstered in a light gray textured fabric with a subtle heathered weave, providing both visual depth and tactile comfort. The technical documentation includes precise dimensioned drawings showing side elevation (88cm height, 34cm seat height), front elevation (59cm width), and top-down plan view with red annotated measurements. Three photorealistic renderings showcase the chair from different angles — front-facing, side profile, and three-quarter perspective — demonstrating the interplay of wood grain, fabric texture, and metallic accents under natural lighting.',
    tools: ['3D Max', 'Corona Renderer', 'AutoCAD'],
    images: ['/images/chair-render-front.jpg', '/images/chair-render-side.jpg', '/images/chair-render-angle.jpg', '/images/chair-technical.jpg'],
    year: '2025',
    location: 'Damascus, Syria',
    client: 'Concept Project',
    area: '88cm H × 59cm W × 53cm D',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
}

const aspectRatios = ['4/3', '3/4', '4/5', '1/1', '3/4', '4/3', '4/5', '1/1', '3/4', '4/5']

export function PortfolioSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [filter, setFilter] = useState<FilterCategory>('all')

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  const handlePrev = useCallback(() => {
    if (!selectedProject) return
    const idx = filteredProjects.findIndex((p) => p.id === selectedProject.id)
    const prev = filteredProjects[(idx - 1 + filteredProjects.length) % filteredProjects.length]
    setSelectedProject(prev)
  }, [selectedProject, filteredProjects])

  const handleNext = useCallback(() => {
    if (!selectedProject) return
    const idx = filteredProjects.findIndex((p) => p.id === selectedProject.id)
    const next = filteredProjects[(idx + 1) % filteredProjects.length]
    setSelectedProject(next)
  }, [selectedProject, filteredProjects])

  useEffect(() => {
    if (!selectedProject) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'ArrowRight') handleNext()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProject, handlePrev, handleNext])

  return (
    <section id="portfolio" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16"
        >
          <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Selected Works</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light mt-3 mb-4 tracking-tight">
            Portfolio
          </h2>
          <div className="section-divider" />
          <p className="text-sm sm:text-base text-muted-foreground mt-6 max-w-2xl leading-relaxed">
            A curated selection of real projects — from luxury resort design and commercial spaces to residential interiors and fashion design. Every piece represents actual client work.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-2 sm:gap-3 mb-10 sm:mb-14"
        >
          {(['all', 'Commercial', 'Hospitality', 'Residential', 'Fashion'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs sm:text-sm tracking-wider uppercase px-4 sm:px-6 py-2 sm:py-3 border transition-all duration-300 ${
                filter === cat
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-gold/20 hover:border-gold/50 text-muted-foreground hover:text-foreground'
              }`}
            >
              {cat === 'all' ? 'All Projects' : cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6 space-y-4 sm:space-y-6"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                layout
                className="break-inside-avoid group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden image-overlay">
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ aspectRatio: aspectRatios[index % aspectRatios.length] }}
                  />
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
                    <span className="text-[10px] sm:text-xs tracking-[0.2em] uppercase px-2.5 sm:px-3 py-1 sm:py-1.5 bg-espresso/60 backdrop-blur-sm text-gold">
                      {project.category}
                    </span>
                    {project.graduation && (
                      <span className="text-[8px] sm:text-[9px] tracking-[0.15em] uppercase px-2 sm:px-2.5 py-0.5 sm:py-1 bg-gold/80 backdrop-blur-sm text-espresso font-medium">
                        Graduation Project
                      </span>
                    )}
                  </div>
                  {/* Multi-image indicator */}
                  {project.images.length > 1 && (
                    <div className="absolute top-3 right-3 z-10">
                      <span className="flex items-center gap-1 text-[10px] sm:text-xs tracking-wider px-2 py-1 bg-espresso/60 backdrop-blur-sm text-white/80">
                        <Image className="h-3 w-3" />
                        {project.images.length}
                      </span>
                    </div>
                  )}
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 sm:p-6 z-10">
                    <h3 className="text-base sm:text-lg text-white font-light mb-1">{project.title}</h3>
                    <p className="text-xs text-white/60 mb-3 line-clamp-2">{project.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gold" />
                        <span className="text-[10px] sm:text-xs text-white/80 tracking-wider">
                          View Project
                        </span>
                      </div>
                      <span className="text-[10px] sm:text-xs text-white/50">{project.year}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Project count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center text-xs text-muted-foreground/50 mt-10 tracking-wider"
        >
          Showing {filteredProjects.length} of {projects.length} projects
        </motion.p>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onPrev={handlePrev}
            onNext={handleNext}
            currentIndex={filteredProjects.findIndex((p) => p.id === selectedProject.id)}
            totalCount={filteredProjects.length}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: {
  project: Project
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  currentIndex: number
  totalCount: number
}) {
  const [activeImg, setActiveImg] = useState(0)
  const hasMultipleImages = project.images.length > 1

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-espresso/90 backdrop-blur-sm" />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        transition={{ duration: 0.35 }}
        className="relative bg-card max-w-5xl w-full max-h-[92vh] overflow-y-auto rounded-lg shadow-2xl z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-espresso/50 hover:bg-espresso/70 text-white"
          aria-label="Close modal"
        >
          <X className="h-4 w-4 sm:h-5 sm:w-5" />
        </Button>

        <div className="md:flex">
          {/* Image Gallery */}
          <div className="md:w-3/5 relative">
            <div className="relative w-full h-56 sm:h-72 md:h-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImg}
                  src={project.images[activeImg]}
                  alt={`${project.title} - Image ${activeImg + 1}`}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>
            </div>
            {/* Category overlay */}
            <div className="absolute top-4 left-4 z-10">
              <span className="text-xs tracking-[0.2em] uppercase px-3 py-1.5 bg-espresso/50 backdrop-blur-sm text-gold">
                {project.category}
              </span>
            </div>
            {/* Image counter */}
            {hasMultipleImages && (
              <div className="absolute top-4 right-14 z-10">
                <span className="text-[10px] text-white/70 tracking-wider">
                  {activeImg + 1}/{project.images.length}
                </span>
              </div>
            )}
            {/* Image dots */}
            {hasMultipleImages && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
                {project.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.stopPropagation(); setActiveImg(i) }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === activeImg ? 'w-6 bg-gold' : 'w-2 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="md:w-2/5 p-5 sm:p-6 md:p-8 flex flex-col">
            <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-light tracking-tight mb-3">
              {project.title}
            </h3>
            {project.graduation && (
              <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs tracking-[0.15em] uppercase px-3 py-1 bg-gradient-to-r from-gold/20 to-gold/10 border border-gold/30 text-gold mb-4 w-fit">
                <Calendar className="h-3 w-3" />
                Graduation Project — مشروع تخرج
              </span>
            )}

            <div className="flex flex-wrap gap-3 mb-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-gold" />
                {project.year}
              </span>
              {project.location && (
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-gold" />
                  {project.location}
                </span>
              )}
              {project.area && (
                <span className="flex items-center gap-1.5">
                  {project.area}
                </span>
              )}
            </div>

            {project.client && (
              <p className="text-xs text-gold/70 mb-4">
                Client: {project.client}
              </p>
            )}

            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {project.description}
            </p>

            <div className="mb-4 p-4 bg-sand/50 rounded-md">
              <p className="text-xs text-muted-foreground leading-relaxed">
                {project.details}
              </p>
            </div>

            {/* Tools */}
            <div className="mb-6">
              <span className="text-[10px] sm:text-xs tracking-wider uppercase text-muted-foreground/70 mb-3 block">
                Tools Used
              </span>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-[11px] sm:text-xs px-3 py-1.5 border border-gold/25 bg-gold/5 text-gold tracking-wider"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-auto flex items-center justify-between">
              <span className="text-[11px] text-muted-foreground/50">
                {currentIndex + 1} / {totalCount}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gold/30 text-gold hover:bg-gold/10 h-9"
                  onClick={onPrev}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  <span className="hidden sm:inline">Prev</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gold/30 text-gold hover:bg-gold/10 h-9"
                  onClick={onNext}
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
