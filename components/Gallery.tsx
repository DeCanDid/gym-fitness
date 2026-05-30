'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useInView } from 'react-intersection-observer'

const galleryItems = [
  {
    id: 1,
    title: 'Modern Facility',
    image: '/gallery-1.png',
    span: 'md:col-span-2',
  },
  {
    id: 2,
    title: 'Group Classes',
    image: '/gallery-2.png',
    span: 'md:row-span-2',
  },
  {
    id: 3,
    title: 'Strength Training',
    image: '/gallery-3.png',
    span: 'md:col-span-1',
  },
  {
    id: 4,
    title: 'Personal Training',
    image: '/gallery-4.png',
    span: 'md:col-span-1',
  },
]

function GalleryItem({ item, index }: { item: typeof galleryItems[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`${item.span} relative h-64 md:h-80 group rounded-lg overflow-hidden cursor-pointer`}
    >
      <Image
        src={item.image}
        alt={item.title}
        fill
        className="object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition-colors duration-300 flex items-center justify-center">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileHover={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-white text-2xl font-bold text-center"
        >
          {item.title}
        </motion.h3>
      </div>
    </motion.div>
  )
}

export default function Gallery() {
  const { ref, inView } = useInView({ threshold: 0.3 })

  return (
    <section id="gallery" className="py-20 sm:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Gym <span className="text-primary">Gallery</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore our state-of-the-art facilities and active community
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6">
          {galleryItems.map((item, index) => (
            <GalleryItem key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
