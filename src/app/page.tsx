import { AgeGate } from '@/components/AgeGate'
import { Navigation } from '@/components/Navigation'
import { Button } from '@/components/Button'
import { BookingForm } from '@/components/BookingForm'
import { Gallery } from '@/components/Gallery'
import { ExpandingBiography } from '@/components/ExpandingBiography'
import { client } from '../../sanity/lib/client'
import { urlForImage } from '../../sanity/lib/image'

async function getData() {
  const hero = await client.fetch(`*[_type == "hero"][0]`)
  const ethos = await client.fetch(`*[_type == "ethos"][0]`)
  const arrangements = await client.fetch(`*[_type == "arrangements"][0]`)
  const gallery = await client.fetch(`*[_type == "gallery"][0]`)
  const etiquette = await client.fetch(`*[_type == "etiquette"][0]`)
  const spoilMe = await client.fetch(`*[_type == "spoilMe"][0]`)
  const booking = await client.fetch(`*[_type == "booking"][0]`)
  return { hero, ethos, arrangements, gallery, etiquette, spoilMe, booking }
}


export const revalidate = 0 // Disable caching entirely so Sanity updates show instantly

export default async function Home() {
  const { hero, ethos, arrangements, gallery, etiquette, spoilMe, booking } = await getData()

  return (
    <main className="min-h-screen bg-ebony-ivory selection:bg-ebony-gold selection:text-ebony-ivory overflow-x-hidden">
      <AgeGate />
      <Navigation />

      {/* Hero Section */}
      <section className="relative z-0 h-screen flex flex-col items-center justify-center overflow-hidden bg-ebony-black">
        {/* The actual background image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('/hero_silhouette.jpg')" }}
        />
        {/* The dark gradient overlay on top of the image */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-ebony-black/80 via-transparent to-ebony-black/90 mix-blend-multiply" />
        
        <div className="relative z-20 flex flex-col items-center space-y-8 px-4 text-center mt-20">
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-ebony-gold">{hero?.subtitle || 'Premium Companionship'}</span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-ebony-ivory tracking-tighter drop-shadow-lg">
            {hero?.title || 'Elegance'} <br /> <span className="italic font-light text-ebony-champagne">{hero?.highlightText || 'Personified'}</span>
          </h1>
          <p className="max-w-md font-sans text-sm md:text-base text-ebony-ivoryDark leading-relaxed drop-shadow-md">
            {hero?.description || 'Exclusive arrangements and curated travel experiences for the discerning gentleman.'}
          </p>
          <div className="pt-8">
            <Button href="#contact" variant="primary" className="bg-ebony-champagne text-ebony-charcoal hover:bg-ebony-gold hover:text-ebony-ivory">
              {hero?.buttonText || 'REQUEST AN INVITATION'}
            </Button>
          </div>
        </div>
      </section>

      {/* Ethos Section */}
      <section id="ethos" className="py-32 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="font-sans text-xs tracking-[0.3em] uppercase text-ebony-gold">{ethos?.subtitle || 'Introduction'}</span>
              <h2 className="font-serif text-4xl lg:text-5xl text-ebony-black">{ethos?.title || 'The Ethos'}</h2>
            </div>
            <div className="w-12 h-[1px] bg-ebony-gold" />
            <div className="space-y-6 font-sans text-ebony-charcoal/80 text-sm md:text-base leading-loose">
              {ethos?.paragraphs?.map((p: string, i: number) => (
                <p key={i}>{p}</p>
              )) || (
                <>
                  <p>True companionship goes beyond the surface. It is about intellectual stimulation, flawless elegance, and the creation of unforgettable moments.</p>
                  <p>I cater exclusively to those who appreciate the finer things in life, offering a presence that complements both intimate dinners and high-profile international travel.</p>
                </>
              )}
            </div>
            <ExpandingBiography stats={ethos?.stats} expandedBiography={ethos?.expandedBiography} />
          </div>
          <div className="relative max-w-sm md:max-w-md mx-auto w-full">
            <div className="aspect-[3/4] bg-ebony-charcoal/10 relative rounded-sm overflow-hidden z-10 shadow-2xl">
              <div 
                className="absolute inset-0 bg-cover bg-center" 
                style={{ backgroundImage: ethos?.image ? `url('${urlForImage(ethos.image).width(1500).quality(100).url()}')` : `url('https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?q=80&w=1500&auto=format&fit=crop')` }} 
              />
            </div>
            {/* Decorative background border */}
            <div className="absolute inset-0 border-2 border-ebony-gold/60 rounded-sm z-0 translate-x-6 translate-y-6" />
          </div>
        </div>
      </section>

      {/* Appreciation Section */}
      <section id="appreciation" className="py-32 bg-ebony-charcoal text-ebony-ivory px-6 md:px-12 relative overflow-hidden">
        {/* Subtle decorative bg element */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-ebony-gold/5 rounded-full blur-[100px]" />
        
        <div className="max-w-6xl mx-auto space-y-20 relative z-10">
          <div className="text-center space-y-6">
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-ebony-gold">{arrangements?.subtitle || 'Expectations'}</span>
            <h2 className="font-serif text-4xl lg:text-5xl text-ebony-ivory">{arrangements?.title || 'Arrangements'}</h2>
            <div className="w-12 h-[1px] bg-ebony-gold mx-auto" />
            <p className="font-sans text-ebony-ivoryDark max-w-lg mx-auto text-sm leading-relaxed pt-4">
              {arrangements?.description || 'My time and energy are highly valued. Below is a brief outline of the expected appreciation for my companionship.'}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {(arrangements?.tiers || [
              { title: "Dinner Date", desc: "A sophisticated evening of fine dining and conversation.", value: "Starting at 1,500" },
              { title: "Overnight", desc: "Unrushed, intimate companionship until the morning.", value: "Starting at 4,000" },
              { title: "Travel", desc: "Accompanying you internationally or for extended escapes.", value: "Custom Arrangement" }
            ]).map((item: any, i: number) => (
              <div key={i} className="group border border-ebony-ivory/10 p-10 space-y-8 flex flex-col justify-between hover:bg-ebony-black hover:border-ebony-gold/30 transition-all duration-500 rounded-sm">
                <div className="space-y-4">
                  <h3 className="font-serif text-2xl text-ebony-champagne group-hover:text-ebony-gold transition-colors">{item.title}</h3>
                  <p className="font-sans text-sm text-ebony-ivoryDark/70 leading-relaxed group-hover:text-ebony-ivoryDark transition-colors">{item.desc}</p>
                </div>
                <div className="pt-8 border-t border-ebony-ivory/10 group-hover:border-ebony-gold/20 font-sans text-xs tracking-[0.2em] uppercase text-ebony-ivory transition-colors">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Etiquette Section */}
      <section id="etiquette" className="py-32 px-6 md:px-12 max-w-4xl mx-auto text-center space-y-16">
        <div className="space-y-6">
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-ebony-gold">{etiquette?.subtitle || 'Conduct'}</span>
          <h2 className="font-serif text-4xl lg:text-5xl text-ebony-black">{etiquette?.title || 'Etiquette & Rules'}</h2>
          <div className="w-12 h-[1px] bg-ebony-gold mx-auto" />
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 text-left">
          {(etiquette?.rules || [
            { title: "Privacy", desc: "Discretion is paramount. I expect complete confidentiality regarding our arrangements, just as I guarantee the same for you." },
            { title: "Hygiene", desc: "Impeccable grooming and personal hygiene are strictly required. I present myself flawlessly and expect the same in return." },
            { title: "Respect", desc: "Politeness, mutual respect, and clear boundaries are non-negotiable. Any aggressive behavior will result in immediate termination." },
            { title: "Booking", desc: "Please reach out with clear intentions and details. Vague inquiries or haggling will not receive a response." }
          ]).map((rule: any, i: number) => (
            <div key={i} className="space-y-3">
              <h3 className="font-serif text-xl text-ebony-black">{rule.title}</h3>
              <p className="font-sans text-sm text-ebony-charcoal/80 leading-relaxed">{rule.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 px-6 md:px-12 bg-ebony-ivoryDark">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-6">
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-ebony-gold">Portfolio</span>
            <h2 className="font-serif text-4xl lg:text-5xl text-ebony-black">Gallery</h2>
            <div className="w-12 h-[1px] bg-ebony-gold mx-auto" />
          </div>
          
          <Gallery images={gallery?.images?.map((img: any) => urlForImage(img).url()).filter(Boolean)} />
        </div>
      </section>

      {/* Spoil Me Section */}
      <section id="spoil-me" className="py-32 px-6 md:px-12 max-w-4xl mx-auto text-center space-y-12">
        <div className="space-y-6">
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-ebony-gold">{spoilMe?.subtitle || 'Gifts'}</span>
          <h2 className="font-serif text-4xl lg:text-5xl text-ebony-black">{spoilMe?.title || 'Spoil Me'}</h2>
          <div className="w-12 h-[1px] bg-ebony-gold mx-auto" />
          <p className="font-sans text-ebony-charcoal/80 text-sm leading-relaxed max-w-lg mx-auto">
            {spoilMe?.description || 'For those who wish to show appreciation outside of our scheduled arrangements, I have curated a selection of items and experiences that catch my eye.'}
          </p>
        </div>
        
        <div className="flex justify-center pt-8">
          <Button href={spoilMe?.buttonUrl || '#'} variant="outline" target="_blank">{spoilMe?.buttonText || 'VIEW WISHLIST'}</Button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-ebony-charcoal px-6 md:px-12">
        <div className="max-w-3xl mx-auto bg-ebony-ivory p-10 md:p-16 rounded-sm shadow-2xl space-y-12 relative -mb-48 border-t border-ebony-champagne">
          <div className="text-center space-y-6">
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-ebony-gold">{booking?.subtitle || 'Invitation'}</span>
            <h2 className="font-serif text-4xl text-ebony-black">{booking?.title || 'Request a Booking'}</h2>
            <div className="w-12 h-[1px] bg-ebony-gold mx-auto" />
          </div>
          
          <BookingForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ebony-black pt-56 pb-16 text-center text-ebony-charcoal">
        <h2 className="font-serif text-2xl text-ebony-ivory mb-6 tracking-widest">EBONY</h2>
        <p className="font-sans text-xs tracking-widest uppercase">© 2024 Ebony. All Rights Reserved.</p>
      </footer>
    </main>
  )
}
