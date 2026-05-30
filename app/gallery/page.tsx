'use client'

import Navigation from '@/components/Navigation'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const images = [
    { id: 1, src: '/images/gym-main.png', alt: 'Main Gym Facility', category: 'facilities' },
    { id: 2, src: '/images/strength-training.png', alt: 'Strength Training', category: 'training' },
    { id: 3, src: '/images/cardio-class.png', alt: 'Cardio Class', category: 'classes' },
    { id: 4, src: '/images/yoga-zen.png', alt: 'Yoga Session', category: 'classes' },
    { id: 5, src: '/images/personal-training.png', alt: 'Personal Training', category: 'training' },
    { id: 6, src: '/images/crossfit-intense.png', alt: 'CrossFit Training', category: 'training' },
    { id: 7, src: '/images/group-fitness.png', alt: 'Group Fitness', category: 'classes' },
    { id: 8, src: '/images/boxing-training.png', alt: 'Boxing Training', category: 'training' },
    { id: 9, src: '/images/spin-class.png', alt: 'Spin Class', category: 'classes' },
    { id: 10, src: '/images/stretching-wellness.png', alt: 'Stretching', category: 'wellness' },
    { id: 11, src: '/images/pilates-core.png', alt: 'Pilates Training', category: 'classes' },
    { id: 12, src: '/images/pool-aquatics.png', alt: 'Pool Facility', category: 'facilities' },
    { id: 13, src: '/images/facility-lounge.png', alt: 'Lounge Area', category: 'facilities' },
    { id: 14, src: '/images/dumbbell-rack.png', alt: 'Equipment', category: 'facilities' },
    { id: 15, src: '/images/treadmill-equipment.png', alt: 'Cardio Equipment', category: 'facilities' },
    { id: 16, src: '/images/meditation-room.png', alt: 'Meditation Room', category: 'wellness' },
    { id: 17, src: '/images/sauna-relaxation.png', alt: 'Sauna', category: 'wellness' },
    { id: 18, src: '/images/community-event.png', alt: 'Community Event', category: 'community' },
    { id: 19, src: '/images/nutrition-coaching.png', alt: 'Nutrition Coaching', category: 'wellness' },
    { id: 20, src: '/images/transformation-result.png', alt: 'Success Stories', category: 'community' },
  ]

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'training', label: 'Training' },
    { id: 'classes', label: 'Classes' },
    { id: 'wellness', label: 'Wellness' },
    { id: 'community', label: 'Community' },
  ]

  const filteredImages = selectedCategory === 'all' 
    ? images 
    : images.filter(img => img.category === selectedCategory)

  return (
    <main className="bg-background text-foreground">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl lg:text-6xl font-bold mb-6" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Our Facility Gallery
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our state-of-the-art fitness center with cutting-edge equipment and premium amenities
          </p>
        </motion.div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-wrap gap-4 justify-center">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                selectedCategory === category.id
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border text-foreground hover:border-primary hover:text-primary'
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.02 }}
              className="rounded-2xl overflow-hidden border border-border hover:border-primary transition-colors group h-64 cursor-pointer"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={400}
                height={300}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-semibold">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredImages.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">No photos found in this category.</p>
          </div>
        )}
      </section>

      {/* Stats */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { label: 'Total Images', value: '20+' },
              { label: 'Facilities', value: '5' },
              { label: 'Training Zones', value: '12' },
              { label: 'Amenities', value: '15' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <h3 className="text-3xl font-bold text-primary mb-2">{stat.value}</h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Experience Our Facility
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Browse our comprehensive gallery or book a personal tour to explore our state-of-the-art facility in person
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="p-8 rounded-2xl border border-border bg-card"
          >
            <h3 className="text-2xl font-bold mb-4">Photo Gallery</h3>
            <p className="text-muted-foreground mb-6">
              Explore our comprehensive collection of photos showcasing our facilities, classes, and community events.
            </p>
            <button className="px-6 py-3 border border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors">
              Browse Gallery
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="p-8 rounded-2xl border border-primary bg-primary/5"
          >
            <h3 className="text-2xl font-bold mb-4">Schedule a Tour</h3>
            <p className="text-muted-foreground mb-6">
              Visit us in person and get a guided tour of our premium facility with our expert staff.
            </p>
            <button className="px-6 py-3 bg-primary text-primary-foreground font-bold rounded-lg hover:opacity-90 transition-opacity">
              Book Tour Now
            </button>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'var(--font-montserrat)' }}>
              Ready to Join Elite Fitness?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get access to all these amazing facilities and start your fitness transformation today
            </p>
            <button className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg hover:opacity-90 transition-opacity inline-block">
              Get Started Today
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Elite Fitness. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
