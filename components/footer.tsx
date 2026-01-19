'use client'

import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-primary-foreground py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="animate-fade-in-up">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300">
                <span className="font-serif font-bold text-lg text-foreground">L</span>
              </div>
              <h3 className="font-serif text-xl font-bold">Luxe Restaurant</h3>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Experience culinary excellence in the heart of Manhattan. Where tradition meets innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <h4 className="font-serif font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="text-primary-foreground/80 hover:text-accent hover:translate-x-1 transition-all duration-300 inline-block">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="text-primary-foreground/80 hover:text-accent hover:translate-x-1 transition-all duration-300 inline-block">
                  Menu
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-primary-foreground/80 hover:text-accent hover:translate-x-1 transition-all duration-300 inline-block">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#location" className="text-primary-foreground/80 hover:text-accent hover:translate-x-1 transition-all duration-300 inline-block">
                  Location
                </a>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h4 className="font-serif font-bold text-lg mb-4">Information</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#contact" className="text-primary-foreground/80 hover:text-accent hover:translate-x-1 transition-all duration-300 inline-block">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-accent hover:translate-x-1 transition-all duration-300 inline-block">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-accent hover:translate-x-1 transition-all duration-300 inline-block">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-accent hover:translate-x-1 transition-all duration-300 inline-block">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <h4 className="font-serif font-bold text-lg mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center hover:bg-accent text-accent hover:text-foreground hover:scale-125 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center hover:bg-accent text-accent hover:text-foreground hover:scale-125 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center hover:bg-accent text-accent hover:text-foreground hover:scale-125 transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center hover:bg-accent text-accent hover:text-foreground hover:scale-125 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/80 text-sm text-center md:text-left">
              © {currentYear} Luxe Restaurant. All rights reserved.
            </p>
            <p className="text-primary-foreground/80 text-sm">
              Crafted with excellence • Fine Dining Since 2015
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
