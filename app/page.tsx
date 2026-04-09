'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useState } from 'react'

/* ─── Image URLs (all verified 200 OK) ─── */
const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&q=80',
  lambo: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80',
  ferrari: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800&q=80',
  rollsRoyce: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&q=80',
  bentley: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=800&q=80',
  mclaren: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80',
  gWagon: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
  airport: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
  cityDrive: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80',
  photoshoot: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80',
  weekend: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&q=80',
}

const WHATSAPP_URL = 'https://wa.me/971585324519?text=Hi%2C%20I%27d%20like%20to%20rent%20a%20luxury%20car%20from%20Prestige%20Drive%20Dubai'

/* ─── Data ─── */
const fleet = [
  {
    brand: 'Lamborghini',
    model: 'Huracán EVO',
    price: '2,500',
    desc: 'Raw power meets Italian elegance. The ultimate Dubai boulevard cruiser.',
    image: IMAGES.lambo,
  },
  {
    brand: 'Ferrari',
    model: '488 GTB',
    price: '2,200',
    desc: 'A twin-turbo masterpiece. Feel the Prancing Horse heritage in every corner.',
    image: IMAGES.ferrari,
  },
  {
    brand: 'Rolls-Royce',
    model: 'Ghost',
    price: '3,500',
    desc: 'The pinnacle of motoring luxury. Silence, power, and unmatched presence.',
    image: IMAGES.rollsRoyce,
  },
  {
    brand: 'Bentley',
    model: 'Continental GT',
    price: '1,800',
    desc: 'Grand touring perfected. British craftsmanship meets effortless speed.',
    image: IMAGES.bentley,
  },
  {
    brand: 'McLaren',
    model: '720S',
    price: '2,800',
    desc: 'Aerospace-inspired performance. A supercar that defies physics.',
    image: IMAGES.mclaren,
  },
  {
    brand: 'Mercedes-AMG',
    model: 'G63',
    price: '1,400',
    desc: 'The iconic G-Wagon. Dominate Dubai\'s roads with unmistakable authority.',
    image: IMAGES.gWagon,
  },
]

const experiences = [
  {
    title: 'Airport Transfer',
    desc: 'Arrive in style. Your chosen supercar waiting at DXB arrivals.',
    image: IMAGES.airport,
    icon: '✈️',
  },
  {
    title: 'Full Day City Drive',
    desc: 'Sheikh Zayed Road to JBR. Experience Dubai behind the wheel of an icon.',
    image: IMAGES.cityDrive,
    icon: '🏙️',
  },
  {
    title: 'Photo Shoot',
    desc: 'Instagram-worthy moments with Dubai\'s most stunning backdrop and our finest cars.',
    image: IMAGES.photoshoot,
    icon: '📸',
  },
  {
    title: 'Weekend Escape',
    desc: 'Take the long road to Abu Dhabi, Hatta, or the desert. Two days, pure freedom.',
    image: IMAGES.weekend,
    icon: '🏔️',
  },
]

const stats = [
  { number: '100+', label: 'Premium Cars' },
  { number: '24/7', label: 'Delivery & Pickup' },
  { number: '5★', label: 'Rated Service' },
  { number: '10+', label: 'Years in Dubai' },
]

const steps = [
  { step: '01', title: 'Choose Your Car', desc: 'Browse our fleet and pick the car that matches your mood, occasion, or dream.' },
  { step: '02', title: 'Confirm & Deliver', desc: 'We handle everything — insurance, delivery to your hotel, home, or office.' },
  { step: '03', title: 'Drive', desc: 'Hit the road. Dubai is yours. Return whenever you\'re ready.' },
]

const testimonials = [
  {
    name: 'Ahmed K.',
    location: 'Dubai Marina resident',
    text: 'Rented a Huracán for my anniversary weekend. The car arrived spotless at my door in 30 minutes. The whole experience felt effortless.',
  },
  {
    name: 'Sarah M.',
    location: 'London, UK — visiting Dubai',
    text: 'First time in Dubai and I wanted to feel the city properly. The Ferrari made every moment unforgettable. The team was incredibly professional.',
  },
  {
    name: 'Rashid A.',
    location: 'Abu Dhabi',
    text: 'I use Prestige Drive every time I have clients in town. The Rolls-Royce Ghost always makes the right impression. Consistent five-star service.',
  },
]

/* ─── Animation variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
}

export default function Home() {
  const [formSubmitted, setFormSubmitted] = useState(false)

  return (
    <>
      {/* ═══════════ NAVBAR ═══════════ */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#080808]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-display font-bold text-xl tracking-tight text-white">
            PRESTIGE<span className="text-gold">.</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-body text-silver-dark">
            <a href="#fleet" className="hover:text-white transition-colors">Fleet</a>
            <a href="#experiences" className="hover:text-white transition-colors">Experiences</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold hover:bg-gold-light text-[#080808] font-semibold text-sm px-5 py-2.5 transition-colors"
          >
            Book Now
          </a>
        </div>
      </nav>

      <main>
        {/* ═══════════ HERO ═══════════ */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <Image
            src={IMAGES.hero}
            alt="Luxury exotic car on Dubai road"
            fill
            className="object-cover"
            priority
            quality={85}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/70 via-[#080808]/40 to-[#080808]" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative z-10 text-center px-6 max-w-4xl"
          >
            <p className="text-gold text-sm font-display font-semibold tracking-[0.3em] uppercase mb-4">
              Premium Exotic Car Rental — Dubai
            </p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] mb-6">
              Drive the<br />
              <span className="gold-gradient">Extraordinary</span>
            </h1>
            <p className="text-silver text-lg md:text-xl max-w-xl mx-auto mb-10 font-body">
              Lamborghini. Ferrari. Rolls-Royce. The world&apos;s finest cars, delivered to your door in Dubai.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#fleet"
                className="bg-white text-[#080808] font-display font-bold text-sm tracking-wide px-8 py-4 hover:bg-silver-light transition-colors"
              >
                EXPLORE FLEET
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-gold text-gold font-display font-bold text-sm tracking-wide px-8 py-4 hover:bg-gold hover:text-[#080808] transition-colors"
              >
                WHATSAPP US
              </a>
            </div>
          </motion.div>
          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          >
            <div className="w-5 h-8 border-2 border-silver/40 rounded-full flex items-start justify-center p-1">
              <div className="w-1 h-2 bg-gold rounded-full" />
            </div>
          </motion.div>
        </section>

        {/* ═══════════ FLEET ═══════════ */}
        <section id="fleet" className="py-24 md:py-32 bg-[#080808]">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="text-center mb-16"
            >
              <p className="text-gold text-sm font-display font-semibold tracking-[0.3em] uppercase mb-3">Our Fleet</p>
              <h2 className="font-serif text-4xl md:text-5xl text-white font-bold">Choose Your Machine</h2>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {fleet.map((car) => (
                <motion.div
                  key={car.model}
                  variants={fadeUp}
                  className="group bg-[#0F0F0F] border border-white/5 overflow-hidden hover:border-gold/30 transition-colors"
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={car.image}
                      alt={`${car.brand} ${car.model} rental Dubai`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent" />
                  </div>
                  <div className="p-6">
                    <p className="text-gold text-xs font-display font-semibold tracking-[0.2em] uppercase mb-1">{car.brand}</p>
                    <h3 className="font-serif text-2xl text-white font-bold mb-2">{car.model}</h3>
                    <p className="text-silver-dark text-sm mb-4 leading-relaxed">{car.desc}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-white font-display font-bold">
                        AED {car.price}<span className="text-silver-dark text-sm font-normal">/day</span>
                      </p>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gold text-sm font-semibold hover:text-gold-light transition-colors"
                      >
                        Reserve →
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════ EXPERIENCES ═══════════ */}
        <section id="experiences" className="py-24 md:py-32 bg-[#0A0A0A]">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="text-center mb-16"
            >
              <p className="text-gold text-sm font-display font-semibold tracking-[0.3em] uppercase mb-3">Experiences</p>
              <h2 className="font-serif text-4xl md:text-5xl text-white font-bold">More Than a Rental</h2>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid md:grid-cols-2 gap-6"
            >
              {experiences.map((exp) => (
                <motion.div
                  key={exp.title}
                  variants={fadeUp}
                  className="group relative h-72 overflow-hidden"
                >
                  <Image
                    src={exp.image}
                    alt={exp.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="text-2xl mb-2 block">{exp.icon}</span>
                    <h3 className="font-serif text-2xl text-white font-bold mb-1">{exp.title}</h3>
                    <p className="text-silver text-sm">{exp.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════ WHY US (Stats) ═══════════ */}
        <section className="py-20 bg-[#080808] border-y border-white/5">
          <div className="max-w-5xl mx-auto px-6">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {stats.map((stat) => (
                <motion.div key={stat.label} variants={fadeUp} className="text-center">
                  <p className="font-serif text-4xl md:text-5xl text-gold font-bold mb-2">{stat.number}</p>
                  <p className="text-silver-dark text-sm font-display tracking-wider uppercase">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════ HOW IT WORKS ═══════════ */}
        <section id="how-it-works" className="py-24 md:py-32 bg-[#0A0A0A]">
          <div className="max-w-5xl mx-auto px-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="text-center mb-16"
            >
              <p className="text-gold text-sm font-display font-semibold tracking-[0.3em] uppercase mb-3">How It Works</p>
              <h2 className="font-serif text-4xl md:text-5xl text-white font-bold">Three Simple Steps</h2>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid md:grid-cols-3 gap-8"
            >
              {steps.map((s) => (
                <motion.div key={s.step} variants={fadeUp} className="text-center md:text-left">
                  <p className="font-serif text-6xl text-gold/20 font-bold mb-4">{s.step}</p>
                  <h3 className="font-display text-xl text-white font-bold mb-3">{s.title}</h3>
                  <p className="text-silver-dark text-sm leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════ TESTIMONIALS ═══════════ */}
        <section className="py-24 md:py-32 bg-[#080808]">
          <div className="max-w-5xl mx-auto px-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="text-center mb-16"
            >
              <p className="text-gold text-sm font-display font-semibold tracking-[0.3em] uppercase mb-3">Testimonials</p>
              <h2 className="font-serif text-4xl md:text-5xl text-white font-bold">What Our Clients Say</h2>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid md:grid-cols-3 gap-6"
            >
              {testimonials.map((t) => (
                <motion.div
                  key={t.name}
                  variants={fadeUp}
                  className="bg-[#0F0F0F] border border-white/5 p-8"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-gold text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-silver text-sm leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
                  <div>
                    <p className="text-white font-display font-semibold text-sm">{t.name}</p>
                    <p className="text-silver-dark text-xs">{t.location}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════ CONTACT / RESERVE ═══════════ */}
        <section id="contact" className="py-24 md:py-32 bg-[#0A0A0A]">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="text-center mb-16"
            >
              <p className="text-gold text-sm font-display font-semibold tracking-[0.3em] uppercase mb-3">Reserve</p>
              <h2 className="font-serif text-4xl md:text-5xl text-white font-bold">Start Your Experience</h2>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Form */}
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                {formSubmitted ? (
                  <div className="bg-[#0F0F0F] border border-gold/30 p-12 text-center">
                    <p className="text-gold text-4xl mb-4">✓</p>
                    <h3 className="font-serif text-2xl text-white font-bold mb-2">Request Received</h3>
                    <p className="text-silver-dark text-sm">We&apos;ll get back to you within the hour.</p>
                  </div>
                ) : (
                  <form
                    action="https://formspree.io/f/xjkvpzge"
                    method="POST"
                    onSubmit={() => setFormSubmitted(true)}
                    className="space-y-4"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        required
                        className="w-full bg-[#0F0F0F] border border-white/10 text-white px-4 py-3.5 text-sm font-body focus:border-gold focus:outline-none transition-colors placeholder:text-silver-muted"
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        required
                        className="w-full bg-[#0F0F0F] border border-white/10 text-white px-4 py-3.5 text-sm font-body focus:border-gold focus:outline-none transition-colors placeholder:text-silver-muted"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Phone / WhatsApp"
                        className="w-full bg-[#0F0F0F] border border-white/10 text-white px-4 py-3.5 text-sm font-body focus:border-gold focus:outline-none transition-colors placeholder:text-silver-muted"
                      />
                      <select
                        name="car"
                        className="w-full bg-[#0F0F0F] border border-white/10 text-silver px-4 py-3.5 text-sm font-body focus:border-gold focus:outline-none transition-colors"
                      >
                        <option value="">Select Car</option>
                        {fleet.map((car) => (
                          <option key={car.model} value={`${car.brand} ${car.model}`}>
                            {car.brand} {car.model}
                          </option>
                        ))}
                      </select>
                    </div>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Tell us about your plans — dates, occasion, special requests..."
                      className="w-full bg-[#0F0F0F] border border-white/10 text-white px-4 py-3.5 text-sm font-body focus:border-gold focus:outline-none transition-colors placeholder:text-silver-muted resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full bg-gold hover:bg-gold-light text-[#080808] font-display font-bold text-sm tracking-wide py-4 transition-colors"
                    >
                      SEND REQUEST
                    </button>
                  </form>
                )}
              </motion.div>

              {/* Map */}
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="w-full h-full min-h-[300px] bg-[#0F0F0F] border border-white/5">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.1785837!2d55.268!3d25.2048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348a67e24b%3A0xff45e502e1ceb7e2!2sDowntown%20Dubai!5e0!3m2!1sen!4v1700000000000!5m2!1sen!4v1700000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '300px', filter: 'invert(90%) hue-rotate(180deg)' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Prestige Drive Dubai - Downtown Dubai"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="bg-[#080808] border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <p className="font-display font-bold text-lg text-white mb-1">
                PRESTIGE<span className="text-gold">.</span>
              </p>
              <p className="text-silver-dark text-xs">Drive the Extraordinary — Dubai</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-silver-dark">
              <a href="mailto:hello@webvanguard.co" className="hover:text-gold transition-colors">
                hello@webvanguard.co
              </a>
              <span className="hidden sm:inline text-white/10">|</span>
              <a href="https://webvanguard.co" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                webvanguard.co
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-silver-muted text-xs">
              © {new Date().getFullYear()} Prestige Drive Dubai. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* ═══════════ WHATSAPP FLOATING BUTTON ═══════════ */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </>
  )
}
