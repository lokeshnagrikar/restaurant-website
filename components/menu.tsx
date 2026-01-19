'use client'

import React from 'react'
import { motion } from 'framer-motion'

const menuData = {
  Starters: [
    {
      name: 'Pan-Seared Foie Gras',
      description: 'With cherry gastrique and brioche crisps',
      price: '$24',
      image: 'https://images.unsplash.com/photo-1604908554025-e477f9c9b8b0?w=600'
    },
    {
      name: 'Oysters Rockefeller',
      description: 'Fresh oysters with spinach, herb butter, and panko',
      price: '$18',
      image: 'https://images.unsplash.com/photo-1601315576600-4f1f4e6c34e1?w=600'
    },
    {
      name: 'Truffle Carpaccio',
      description: 'Shaved Parmigiano-Reggiano with black truffle oil',
      price: '$22',
      image: 'https://images.unsplash.com/photo-1625944525533-473f1a3b6f5e?w=600'
    }
  ],
  'Main Course': [
    {
      name: 'Wagyu Beef Filet',
      description: 'A5 Japanese Wagyu with roasted vegetables and truffle jus',
      price: '$52',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600'
    },
    {
      name: 'Pan-Seared Halibut',
      description: 'Wild halibut with beurre blanc and asparagus',
      price: '$42',
      image: 'https://images.unsplash.com/photo-1604908177522-432bb6c70b07?w=600'
    },
    {
      name: "Duck à l'Orange",
      description: 'Orange gastrique with seasonal vegetables',
      price: '$38',
      image: 'https://images.unsplash.com/photo-1604908177091-3e523a3c9f1e?w=600'
    }
  ],
  Desserts: [
    {
      name: 'Chocolate Soufflé',
      description: 'Dark chocolate with vanilla bean ice cream',
      price: '$14',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600'
    },
    {
      name: 'Crème Brûlée',
      description: 'Caramelized sugar with fresh berries',
      price: '$12',
      image: 'https://images.unsplash.com/photo-1612198790700-0ff7e43f4c9c?w=600'
    }
  ],
  Drinks: [
    {
      name: 'Château Margaux 2010',
      description: 'Bordeaux - Full bodied with elegant tannins',
      price: '$180',
      image: 'https://images.unsplash.com/photo-1562601579-599dec564e06?w=600'
    },
    {
      name: 'Cristal Champagne',
      description: 'Premium French champagne with fruity notes',
      price: '$95',
      image: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=600'
    },
    {
      name: 'Signature Cocktail',
      description: 'Our house special blend with premium spirits',
      price: '$16',
      image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600'
    }
  ]
}

export default function Menu() {
  const [activeCategory, setActiveCategory] =
    React.useState<keyof typeof menuData>('Starters')

  return (
    <section
      id="menu"
      className="relative py-28 px-6 bg-background/95 backdrop-blur-sm"
    >
      <div className="max-w-6xl mx-auto text-[#2a1a12]">

        {/* HEADER */}
        <div className="text-center mb-20">
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Our Menu
          </h2>
          <div className="w-20 h-1 mx-auto mb-6 bg-gradient-to-r from-[#D4AF37] to-[#B8941A]" />
          <p className="text-[#5c3b2e] max-w-2xl mx-auto">
            Carefully curated dishes inspired by fine dining excellence
          </p>
        </div>

        {/* TABS */}
        <div className="flex flex-wrap gap-4 justify-center mb-16">
          {Object.keys(menuData).map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category as keyof typeof menuData)}
              className={`px-8 py-3 rounded-full font-serif font-semibold transition
                ${
                  activeCategory === category
                    ? 'bg-[#D4AF37] text-[#1a0f0f] shadow-lg'
                    : 'bg-white/60 text-[#2a1a12] hover:bg-white'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* ITEMS */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid gap-8 max-w-4xl mx-auto"
        >
          {menuData[activeCategory].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="flex gap-6 p-6 rounded-2xl bg-white/70 backdrop-blur-md shadow-md hover:shadow-xl transition"
            >
              {/* IMAGE */}
              <div className="w-28 h-28 overflow-hidden rounded-xl flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-110 transition duration-500"
                />
              </div>

              {/* TEXT */}
              <div className="flex-1">
                <div className="flex justify-between mb-2">
                  <h3 className="font-serif text-xl font-bold">
                    {item.name}
                  </h3>
                  <span className="font-serif text-lg font-bold text-[#D4AF37]">
                    {item.price}
                  </span>
                </div>
                <p className="text-[#6b4a3a]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
