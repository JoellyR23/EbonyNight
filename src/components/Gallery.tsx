'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Modal } from './Modal'

const PLACEHOLDER_IMAGES = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1513379733131-47fc74b45fc7?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop'
]

interface GalleryProps {
  images?: string[]
}

export function Gallery({ images }: GalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const displayImages = images && images.length > 0 ? images : PLACEHOLDER_IMAGES

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {displayImages.map((src, idx) => (
          <button 
            key={idx}
            onClick={() => setSelectedImage(src)}
            className="relative aspect-[3/4] bg-ebony-charcoal/10 overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ebony-gold rounded-sm"
          >
            <Image 
              src={src}
              alt="Gallery thumbnail"
              fill
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
            <div className="absolute inset-0 z-10 bg-ebony-black/0 group-hover:bg-ebony-black/20 transition-colors duration-300" />
          </button>
        ))}
      </div>

      <Modal isOpen={!!selectedImage} onClose={() => setSelectedImage(null)}>
        {selectedImage && (
          <div className="relative w-full h-[75vh]">
            <Image 
              src={selectedImage} 
              alt="Gallery preview" 
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        )}
      </Modal>
    </>
  )
}
