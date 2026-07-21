'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { ReactNode } from 'react'

interface ButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  fullWidth?: boolean
  href?: string
  target?: string
}

export function Button({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '',
  href,
  target,
  ...props 
}: ButtonProps) {
  
  const baseStyles = "min-h-[44px] min-w-[44px] px-8 py-3 rounded-sm font-sans tracking-widest uppercase text-xs transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ebony-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ebony-ivory disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center inline-block"
  
  const variants = {
    primary: "bg-ebony-charcoal text-ebony-ivory hover:bg-ebony-black",
    secondary: "bg-ebony-champagne text-ebony-charcoal hover:bg-ebony-gold hover:text-ebony-ivory",
    outline: "border border-ebony-charcoal text-ebony-charcoal hover:bg-ebony-charcoal hover:text-ebony-ivory",
    ghost: "bg-transparent text-ebony-charcoal hover:bg-ebony-ivoryDark"
  }

  const widthStyle = fullWidth ? "w-full" : "w-auto"
  const combinedClassName = `${baseStyles} ${variants[variant]} ${widthStyle} ${className}`

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        whileTap={{ scale: 0.98 }}
        className={combinedClassName}
        {...(props as any)}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={combinedClassName}
      {...props}
    >
      {children}
    </motion.button>
  )
}
