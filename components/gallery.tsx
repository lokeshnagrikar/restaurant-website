'use client'

import { Eye } from 'lucide-react'

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop',
    alt: 'Gourmet plated dish',
    category: 'Food'
  },
  {
    src: 'https://images.unsplash.com/photo-1495195134817-aeb325a55b65?w=500&h=500&fit=crop',
    alt: 'Elegant dining room',
    category: 'Ambience'
  },
  {
    src: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=500&fit=crop',
    alt: 'Exquisite plating',
    category: 'Food'
  },
  {
    src: 'https://images.unsplash.com/photo-1504674900787-f32b4abb69da?w=500&h=500&fit=crop',
    alt: 'Restaurant interior',
    category: 'Ambience'
  },
  {
    src: 'https://images.unsplash.com/photo-1556910103-1c02745aefb4?w=500&h=500&fit=crop',
    alt: 'Fine dining dessert',
    category: 'Food'
  },
  {
    src: 'https://images.unsplash.com/photo-1560707303-4e980ce876ad?w=500&h=500&fit=crop',
    alt: 'Modern restaurant design',
    category: 'Ambience'
  }
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 bg-[#FFF1EE]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
            Gallery
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-secondary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the beauty of our cuisine and the elegance of our dining space
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg aspect-square cursor-pointer animate-fade-in-up shadow-md hover:shadow-2xl transition-shadow duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex flex-col items-center justify-center gap-3">
                <Eye className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="text-white font-serif text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {image.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
