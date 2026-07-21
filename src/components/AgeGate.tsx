'use client'

import { useState, useEffect } from 'react'
import { Modal } from './Modal'
import { Button } from './Button'

export function AgeGate() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const hasVerified = sessionStorage.getItem('ageVerified')
    if (!hasVerified) {
      setIsOpen(true)
    }
  }, [])

  const handleVerify = () => {
    sessionStorage.setItem('ageVerified', 'true')
    setIsOpen(false)
  }

  const handleExit = () => {
    window.location.href = 'https://google.com'
  }

  // Prevent hydration mismatch
  if (!isMounted) return null

  return (
    <Modal isOpen={isOpen} onClose={() => {}} hideCloseButton={true}>
      <div className="text-center space-y-10 py-4">
        <div className="space-y-6">
          <h2 className="font-serif text-3xl md:text-4xl text-ebony-black tracking-wide">
            Are you 18 or older?
          </h2>
          <div className="w-12 h-[1px] bg-ebony-gold mx-auto" />
          <p className="font-sans text-ebony-charcoal text-sm leading-relaxed max-w-sm mx-auto">
            This website contains content intended only for adults. You must be at least 18 years of age to enter.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
          <Button variant="outline" onClick={handleExit} fullWidth>
            EXIT
          </Button>
          <Button variant="primary" onClick={handleVerify} fullWidth>
            ENTER
          </Button>
        </div>
      </div>
    </Modal>
  )
}
