'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChefHat, Utensils, Star } from 'lucide-react'

type Particle = {
  width: number
  height: number
  top: string
  left: string
  duration: number
  delay: number
}

export default function Hero() {
  const [particles, setParticles] = useState<Particle[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    // ✅ Generate ONLY on client → hydration safe
    const generated: Particle[] = [...Array(30)].map(() => ({
      width: Math.random() * 3 + 2,
      height: Math.random() * 3 + 2,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: Math.random() * 6 + 6,
      delay: Math.random() * 5,
    }))

    setParticles(generated)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
   <section
  id="home"
  className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-[#FFF1EE]"
>


      {/* ================= BACKGROUND ================= */}
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1, y: [-20, 20, -20] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        <img
          src="https://images.unsplash.com/photo-1414235077428-338d886e6b0d?w=1600"
          className="w-full h-full object-cover"
          alt="Fine dining"
        />

        <div className="absolute inset-0 bg-gradient-to-br from-[#8B2635]/80 via-[#5A1623]/85 to-black/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,.85)_100%)]" />
      </motion.div>

      {/* ================= GOLD PARTICLES ================= */}
      {mounted && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {particles.map((particle, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full"
              style={{
                width: particle.width,
                height: particle.height,
                background: '#D4AF37',
                top: particle.top,
                left: particle.left,
                opacity: 0.6,
              }}
              animate={{ y: [-20, -250], opacity: [0, 0.8, 0] }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: 'linear',
              }}
            />
          ))}
        </div>
      )}

      {/* ================= FLOATING ICONS ================= */}
      {[Star, Utensils, ChefHat].map((Icon, i) => (
        <motion.div
          key={i}
          className="absolute opacity-30"
          style={{
            top: `${20 + i * 25}%`,
            left: i === 1 ? 'auto' : '8%',
            right: i === 1 ? '8%' : 'auto',
          }}
          animate={{ y: [0, -25, 0], rotate: [0, 6, -6, 0] }}
          transition={{ duration: 6 + i, repeat: Infinity }}
        >
          <Icon
            className="w-10 h-10"
            style={{
              background:
                'linear-gradient(135deg,#D4AF37,#C9A227,#B8941A)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 14px rgba(212,175,55,.8))',
            }}
          />
        </motion.div>
      ))}

      {/* ================= CONTENT ================= */}
      <motion.div
        className="relative z-10 max-w-4xl px-6 text-center text-white"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        onMouseMove={(e) => {
          const x = (e.clientX / window.innerWidth - 0.5) * 15
          const y = (e.clientY / window.innerHeight - 0.5) * 15
          e.currentTarget.style.transform = `rotateX(${-y}deg) rotateY(${x}deg)`
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'rotateX(0) rotateY(0)'
        }}
        style={{ transition: 'transform 0.3s ease' }}
      >
        {/* Badge */}
        <div
          className="inline-block mb-6 px-6 py-2 rounded-full text-sm tracking-widest uppercase"
          style={{
            background: 'rgba(212,175,55,.15)',
            border: '1px solid rgba(212,175,55,.4)',
            backdropFilter: 'blur(10px)',
          }}
        >
          Michelin-Inspired Cuisine
        </div>

        {/* Heading */}
        <h1
          className="font-serif text-6xl md:text-8xl font-bold mb-6"
          style={{
  background: 'linear-gradient(90deg,#2a1a12,#D4AF37,#F5E6D3)',
  backgroundSize: '200% 200%',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  animation: 'gradientMove 5s ease infinite',
}}

        >
          Culinary Excellence Awaits
        </h1>

        <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-10 text-gray-100">
          An unforgettable dining experience where premium ingredients meet
          refined culinary artistry.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <motion.button
            onClick={() => scrollToSection('menu')}
            className="relative px-10 py-5 rounded-xl font-serif text-lg font-semibold overflow-hidden"
            style={{
              background:
                'linear-gradient(135deg,#D4AF37,#C9A227,#B8941A)',
              color: '#1a0f0f',
            }}
            animate={{
              boxShadow: [
                '0 0 30px rgba(212,175,55,.4)',
                '0 0 60px rgba(212,175,55,.7)',
                '0 0 30px rgba(212,175,55,.4)',
              ],
            }}
            transition={{ duration: 2.5, repeat: Infinity }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Our Menu
          </motion.button>

          <motion.button
            onClick={() => scrollToSection('contact')}
            className="px-10 py-5 rounded-xl border-2 font-serif text-lg font-semibold"
            style={{
              borderColor: '#D4AF37',
              background: 'rgba(212,175,55,.12)',
              backdropFilter: 'blur(10px)',
            }}
            whileHover={{
              scale: 1.1,
              backgroundColor: 'rgba(212,175,55,.25)',
            }}
            whileTap={{ scale: 0.95 }}
          >
            Make a Reservation
          </motion.button>
        </div>

        <p className="mt-10 font-serif italic text-[#F5E6D3]/80">
          “Cooking is an art — every plate tells a story.”
        </p>
      </motion.div>

      {/* Marquee */}
      <motion.div
        className="absolute bottom-8 w-full text-[#D4AF37]/40 uppercase tracking-widest text-sm"
        animate={{ x: ['100%', '-100%'] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      >
        Seasonal Menu • Fine Wine • Chef’s Table • Private Dining • Michelin Inspired
      </motion.div>

      {/* Film grain */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage:
            'url(https://grainy-gradients.vercel.app/noise.svg)',
        }}
      />

      <style jsx>{`
        @keyframes gradientMove {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </section>
  )
}
