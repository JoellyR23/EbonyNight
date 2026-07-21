'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Ethos', href: '#ethos' },
    { name: 'Appreciation', href: '#appreciation' },
    { name: 'Etiquette', href: '#etiquette' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Spoil Me', href: '#spoil-me' },
  ]

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${isScrolled ? 'bg-ebony-ivory/95 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className={`font-serif text-2xl tracking-widest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ebony-gold px-2 py-1 transition-colors duration-500 ${isScrolled ? 'text-ebony-black' : 'text-ebony-ivory'}`}>
          EBONY
        </Link>
        
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className={`font-sans text-xs tracking-widest uppercase transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ebony-gold px-2 py-2 ${isScrolled ? 'text-ebony-charcoal hover:text-ebony-gold' : 'text-ebony-ivory/90 hover:text-ebony-champagne'}`}
            >
              {link.name}
            </Link>
          ))}
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className={`font-sans text-xs tracking-widest uppercase border px-6 py-3 transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ebony-gold rounded-sm ml-4 ${
              isScrolled 
                ? 'border-ebony-charcoal text-ebony-charcoal hover:bg-ebony-charcoal hover:text-ebony-ivory' 
                : 'border-ebony-ivory/50 text-ebony-ivory hover:bg-ebony-ivory hover:text-ebony-black'
            }`}
          >
            Booking
          </button>
        </nav>
      </div>
    </motion.header>
  )
}
