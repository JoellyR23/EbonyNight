'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from './Button'

interface ExpandingBiographyProps {
  stats?: Array<{ label: string; value: string }>
  expandedBiography?: string
}

export function ExpandingBiography({ stats, expandedBiography }: ExpandingBiographyProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const details = stats && stats.length > 0 ? stats : [
    { label: 'Age', value: '19' },
    { label: 'Height', value: '5\'9" (175cm)' },
    { label: 'Measurements', value: '34-24-36' },
    { label: 'Hair', value: 'Natural, Dark' },
    { label: 'Eyes', value: 'Deep Brown' },
    { label: 'Demeanor', value: 'Elegant, Submissive yet Intellectual' },
    { label: 'Languages', value: 'English, French' }
  ]

  const bioText = expandedBiography || "Beyond the physical, I am a muse for those who appreciate quiet confidence and sophisticated conversation. My youth is balanced by an old soul and an inherent understanding of discretion and high-society etiquette."

  return (
    <div className="space-y-8">
      <Button 
        variant="outline" 
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {isExpanded ? 'CLOSE BIOGRAPHY' : 'READ FULL BIOGRAPHY'}
      </Button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="bg-ebony-charcoal/5 border border-ebony-charcoal/10 p-8 rounded-sm space-y-6">
              <h3 className="font-serif text-2xl text-ebony-black">The Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {details.map((item, idx) => (
                  <div key={idx} className="flex justify-between border-b border-ebony-charcoal/10 pb-2">
                    <span className="font-sans text-xs tracking-widest uppercase text-ebony-charcoal/60">{item.label}</span>
                    <span className="font-sans text-sm text-ebony-black text-right">{item.value}</span>
                  </div>
                ))}
              </div>
              <p className="font-sans text-sm leading-relaxed text-ebony-charcoal/80 pt-4 border-t border-ebony-charcoal/10">
                {bioText}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
