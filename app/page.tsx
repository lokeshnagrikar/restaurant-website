'use client'

import { useState } from 'react'
import Navigation from '@/components/navigation'
import Hero from '@/components/hero'
import Menu from '@/components/menu'
import Gallery from '@/components/gallery'
import Location from '@/components/location'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Hero />
      <Menu />
      <Gallery />
      <Location />
      <Contact />
      <Footer />
    </main>
  )
}
