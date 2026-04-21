'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUp, Instagram, Linkedin } from 'lucide-react'

export function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const socialLinks = [
    {
      name: 'Stratus Store on Instagram',
      href: 'https://instagram.com/stratus_store_',
      icon: Instagram,
    },
    {
      name: 'Pinterest',
      href: 'https://pinterest.com/sedra.design',
      icon: () => (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
        </svg>
      ),
    },
    {
      name: 'Behance',
      href: 'https://behance.net/sedra.design',
      icon: () => (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.609.41.28.733.65.96 1.114.225.463.34 1.005.34 1.628 0 .702-.172 1.287-.514 1.757-.342.467-.805.838-1.39 1.114.804.23 1.41.655 1.82 1.27.41.614.618 1.358.618 2.232 0 .702-.152 1.297-.46 1.782-.305.485-.71.87-1.212 1.154-.504.284-1.06.49-1.674.616-.613.124-1.23.186-1.852.186H0V4.503h6.938zM6.545 10.16c.55 0 1.01-.142 1.38-.424.37-.283.555-.712.555-1.287 0-.324-.058-.59-.174-.797-.115-.21-.273-.37-.473-.488-.2-.117-.432-.2-.695-.246-.264-.048-.537-.07-.82-.07H3.44v3.31h3.105zm.2 5.66c.31 0 .603-.03.878-.09.273-.06.515-.16.725-.297.21-.138.377-.33.5-.58.125-.248.187-.564.187-.95 0-.753-.215-1.294-.645-1.623-.43-.33-.997-.494-1.7-.494H3.44v4.033h3.305zM15.8 4.07h6.004v1.672H15.8V4.07zM21.346 14.106c-.18.564-.436 1.054-.77 1.473-.334.418-.736.75-1.207 1-.47.247-.998.37-1.585.37-.59 0-1.117-.123-1.59-.37-.47-.25-.874-.582-1.21-1-.335-.42-.59-.91-.77-1.474-.178-.564-.268-1.17-.268-1.818 0-.64.09-1.246.27-1.817.178-.57.43-1.065.758-1.48.328-.418.727-.748 1.2-.99.47-.24.99-.362 1.56-.362.59 0 1.11.122 1.58.362.47.243.865.57 1.19.987.326.418.575.912.748 1.484.173.57.26 1.176.26 1.816 0 .648-.09 1.254-.27 1.818v.012zM19.79 10.02c-.082-.347-.21-.66-.386-.94-.175-.28-.4-.507-.674-.68-.274-.17-.602-.257-.986-.257-.38 0-.707.086-.98.258-.274.173-.5.4-.674.68-.175.28-.304.593-.387.94-.083.347-.124.7-.124 1.058 0 .36.04.71.124 1.056.083.347.212.657.387.93.174.274.4.495.674.66.273.17.6.253.98.253.384 0 .712-.084.986-.253.273-.165.5-.386.674-.66.175-.273.304-.583.386-.93.082-.347.123-.696.123-1.056 0-.358-.04-.71-.123-1.058z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/sedra-design',
      icon: Linkedin,
    },
  ]

  return (
    <footer ref={ref} className="border-t border-gold/15 bg-charcoal text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          {/* Logo */}
          <a href="#home" className="text-2xl sm:text-3xl font-light tracking-widest mb-4">
            <span className="text-gradient-gold font-medium">SEDRA</span>
            <span className="text-gold/50 hidden sm:inline"> design</span>
          </a>

          <p className="text-xs sm:text-sm text-gold/50 max-w-md mb-8 leading-relaxed">
            Interior designer specializing in creating beautiful, functional spaces through the art
            of 3D visualization and meticulous attention to detail.
          </p>

          {/* Navigation */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-8">
            {['About', 'Services', 'Portfolio', 'Education', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-xs tracking-wider text-gold/40 hover:text-gold transition-colors uppercase"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-3 mb-8">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full border border-gold/20 hover:border-gold/50 flex items-center justify-center transition-all duration-300 hover:bg-gold/10 group text-gold/40 group-hover:text-gold"
                aria-label={social.name}
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="h-10 w-10 rounded-full border border-gold/20 hover:border-gold/50 flex items-center justify-center transition-all duration-300 hover:bg-gold/10 group mb-8"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4 text-gold/40 group-hover:text-gold transition-colors" />
          </button>

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-[11px] text-gold/30 tracking-wider">
            <p>&copy; {new Date().getFullYear()} Sedra Abd Al Salam Ayoush. All rights reserved.</p>
            <span className="hidden sm:inline">|</span>
            <p>Crafted with passion for interior design</p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
