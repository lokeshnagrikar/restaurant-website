'use client'

import React from "react"

import { useState } from 'react'
import { Mail, Phone as PhoneIcon, Clock as ClockIcon, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: '2',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real application, this would send data to a backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        guests: '2',
        message: ''
      })
    }, 3000)
  }

  return (
    <section id="contact" className="py-24 px-6 bg-[#FFF1EE]">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
            Get In Touch
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-secondary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground">
            Reserve your table or send us a message
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Contact Info Cards */}
          <div className="p-6 bg-card border border-border rounded-lg text-center hover:shadow-xl hover:border-accent transition-all duration-300 animate-fade-in-up cursor-pointer transform hover:scale-105">
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center hover:bg-accent/20 transition-colors">
                <Mail className="w-8 h-8 text-accent" />
              </div>
            </div>
            <h3 className="font-serif font-bold text-foreground mb-2">Email</h3>
            <a href="mailto:info@luxerestaurant.com" className="text-muted-foreground hover:text-accent transition-colors font-medium">
              info@luxerestaurant.com
            </a>
          </div>

          <div className="p-6 bg-card border border-border rounded-lg text-center hover:shadow-xl hover:border-accent transition-all duration-300 animate-fade-in-up cursor-pointer transform hover:scale-105" style={{ animationDelay: '0.1s' }}>
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center hover:bg-secondary/20 transition-colors">
                <PhoneIcon className="w-8 h-8 text-secondary" />
              </div>
            </div>
            <h3 className="font-serif font-bold text-foreground mb-2">Phone</h3>
            <a href="tel:+12125551234" className="text-muted-foreground hover:text-accent transition-colors font-medium">
              +1 (212) 555-1234
            </a>
          </div>

          <div className="p-6 bg-card border border-border rounded-lg text-center hover:shadow-xl hover:border-accent transition-all duration-300 animate-fade-in-up cursor-pointer transform hover:scale-105" style={{ animationDelay: '0.2s' }}>
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center hover:bg-accent/20 transition-colors">
                <ClockIcon className="w-8 h-8 text-accent" />
              </div>
            </div>
            <h3 className="font-serif font-bold text-foreground mb-2">Hours</h3>
            <p className="text-muted-foreground text-sm font-medium">
              Tue - Sun: 5PM - 11PM<br />Closed Mondays
            </p>
          </div>
        </div>

        {/* Reservation Form */}
        <div className="bg-card border border-border rounded-lg p-8 md:p-12 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          {submitted && (
            <div className="mb-6 p-4 bg-accent/10 border border-accent rounded-lg animate-fade-in-up flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
              <p className="text-accent font-serif font-semibold">
                Thank you! We've received your message and will be in touch shortly.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="animate-fade-in-up">
                <label className="block text-foreground font-serif font-semibold mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent text-foreground transition-all duration-300"
                  placeholder="John Smith"
                />
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <label className="block text-foreground font-serif font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent text-foreground transition-all duration-300"
                  placeholder="john@example.com"
                />
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <label className="block text-foreground font-serif font-semibold mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent text-foreground transition-all duration-300"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <label className="block text-foreground font-serif font-semibold mb-2">
                  Preferred Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent text-foreground transition-all duration-300"
                />
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <label className="block text-foreground font-serif font-semibold mb-2">
                  Number of Guests
                </label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent text-foreground transition-all duration-300"
                >
                  {[2, 3, 4, 5, 6, 7, 8].map(num => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <label className="block text-foreground font-serif font-semibold mb-2">
                Special Requests
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent text-foreground resize-none transition-all duration-300"
                placeholder="Tell us about dietary restrictions, special occasions, or any other requests..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-accent text-accent-foreground font-serif font-bold text-lg rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 active:scale-95 animate-fade-in-up"
              style={{ animationDelay: '0.6s' }}
            >
              Make a Reservation
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
