'use client'

import { useState } from 'react'
import { Button } from './Button'

export function BookingForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('submitting')
    
    const formData = new FormData(e.currentTarget)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: formData
      })
      
      if (response.ok) {
        setStatus('success')
      } else {
        setStatus('idle')
        alert('Something went wrong. Please try again.')
      }
    } catch (error) {
      setStatus('idle')
      alert('Network error. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <div className="text-center space-y-4 py-12">
        <h3 className="font-serif text-2xl text-ebony-black">Request Received</h3>
        <p className="font-sans text-ebony-charcoal text-sm">
          Thank you for reaching out. I will review your details and respond shortly.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
      {/* Honeypot Spam Protection */}
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="block font-sans text-xs tracking-widest uppercase text-ebony-charcoal">Name / Alias</label>
          <input required type="text" name="name" id="name" className="w-full bg-ebony-ivoryDark border border-ebony-charcoal/20 px-4 py-3 min-h-[44px] focus:outline-none focus:ring-1 focus:ring-ebony-gold focus:border-ebony-gold rounded-sm text-ebony-black font-sans text-sm" />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="block font-sans text-xs tracking-widest uppercase text-ebony-charcoal">Email</label>
          <input required type="email" name="email" id="email" className="w-full bg-ebony-ivoryDark border border-ebony-charcoal/20 px-4 py-3 min-h-[44px] focus:outline-none focus:ring-1 focus:ring-ebony-gold focus:border-ebony-gold rounded-sm text-ebony-black font-sans text-sm" />
        </div>
      </div>
      
      <div className="space-y-2">
        <label htmlFor="arrangement" className="block font-sans text-xs tracking-widest uppercase text-ebony-charcoal">Desired Arrangement</label>
        <select required name="arrangement" id="arrangement" className="w-full bg-ebony-ivoryDark border border-ebony-charcoal/20 px-4 py-3 min-h-[44px] focus:outline-none focus:ring-1 focus:ring-ebony-gold focus:border-ebony-gold rounded-sm text-ebony-black font-sans text-sm">
          <option value="">Select an option</option>
          <option value="dinner">Dinner Date</option>
          <option value="overnight">Overnight</option>
          <option value="travel">Travel / Weekend</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="details" className="block font-sans text-xs tracking-widest uppercase text-ebony-charcoal">Details & Expectations</label>
        <textarea required name="details" id="details" rows={4} className="w-full bg-ebony-ivoryDark border border-ebony-charcoal/20 px-4 py-3 focus:outline-none focus:ring-1 focus:ring-ebony-gold focus:border-ebony-gold rounded-sm text-ebony-black font-sans text-sm resize-none"></textarea>
      </div>

      <div className="pt-4 text-center">
        <Button variant="primary" type="submit" disabled={status === 'submitting'} fullWidth>
          {status === 'submitting' ? 'SENDING...' : 'SUBMIT INVITATION'}
        </Button>
      </div>
    </form>
  )
}
