'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useSyncExternalStore } from 'react'

const emptySubscribe = () => () => {}

function useMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false)
}

export function Preloader() {
  const mounted = useMounted()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!mounted) return
    const timer = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(timer)
  }, [mounted])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-charcoal"
        >
          <div className="text-center">
            {/* Animated Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl sm:text-5xl font-light tracking-[0.3em] text-white mb-3">
                <span className="text-gradient-gold font-medium">SEDRA</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-xs tracking-[0.4em] uppercase text-gold/50 mb-8"
            >
              Interior Design
            </motion.p>

            {/* Loading Bar */}
            <div className="w-48 h-[1px] bg-white/10 mx-auto overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.8, ease: 'easeInOut' }}
                className="h-full bg-gold"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
