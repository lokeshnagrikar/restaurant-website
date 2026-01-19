'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50 border-b border-border shadow-sm">
      <nav className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-accent to-secondary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-serif font-bold text-lg">L</span>
          </div>
          <h1 className="font-serif text-xl font-bold text-foreground hidden sm:block">
            Luxe Restaurant
          </h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('home')}
            className="text-foreground hover:text-accent transition-colors font-medium"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('menu')}
            className="text-foreground hover:text-accent transition-colors font-medium"
          >
            Menu
          </button>
          <button
            onClick={() => scrollToSection('gallery')}
            className="text-foreground hover:text-accent transition-colors font-medium"
          >
            Gallery
          </button>
          <button
            onClick={() => scrollToSection('location')}
            className="text-foreground hover:text-accent transition-colors font-medium"
          >
            Location
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-6 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-opacity-90 transition-all font-medium"
          >
            Contact
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="max-w-6xl mx-auto px-6 py-4 space-y-3">
            <button
              onClick={() => scrollToSection('home')}
              className="block w-full text-left py-2 text-foreground hover:text-accent transition-colors font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('menu')}
              className="block w-full text-left py-2 text-foreground hover:text-accent transition-colors font-medium"
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="block w-full text-left py-2 text-foreground hover:text-accent transition-colors font-medium"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('location')}
              className="block w-full text-left py-2 text-foreground hover:text-accent transition-colors font-medium"
            >
              Location
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full py-2 bg-accent text-accent-foreground rounded-lg hover:bg-opacity-90 transition-all font-medium"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
