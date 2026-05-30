'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useInView } from 'react-intersection-observer'
import { Facebook, Instagram, Twitter } from 'lucide-react'

const trainers = [
  {
    id: 1,
    name: 'Marcus Johnson',
    specialty: 'Strength Coach',
    bio: '10+ years of experience in strength training and body composition transformation.',
    image: '/trainer-1.png',
  },
  {
    id: 2,
    name: 'Sarah Williams',
    specialty: 'Cardio Specialist',
    bio: 'Expert in high-intensity interval training and endurance building programs.',
    image: '/trainer-2.png',
  },
  {
    id: 3,
    name: 'Alex Chen',
    specialty: 'Functional Fitness',
    bio: 'Certified in CrossFit and functional movement patterns for optimal performance.',
    image: '/trainer-3.png',
  },
]

function TrainerCard({ trainer, index }: { trainer: typeof trainers[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative h-80 mb-6 rounded-lg overflow-hidden">
        <Image
          src={trainer.image}
          alt={trainer.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300" />
        
        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 left-0 right-0 flex justify-center gap-4"
        >
          <button className="p-2 bg-primary text-primary-foreground rounded-full hover:opacity-80 transition-opacity">
            <Facebook size={18} />
          </button>
          <button className="p-2 bg-primary text-primary-foreground rounded-full hover:opacity-80 transition-opacity">
            <Instagram size={18} />
          </button>
          <button className="p-2 bg-primary text-primary-foreground rounded-full hover:opacity-80 transition-opacity">
            <Twitter size={18} />
          </button>
        </motion.div>
      </div>

      <div className="text-center">
        <h3 className="text-2xl font-bold text-white mb-2">{trainer.name}</h3>
        <p className="text-primary font-semibold mb-3">{trainer.specialty}</p>
        <p className="text-gray-400 text-sm">{trainer.bio}</p>
      </div>
    </motion.div>
  )
}

export default function Trainers() {
  const { ref, inView } = useInView({ threshold: 0.3 })

  return (
    <section id="trainers" className="py-20 sm:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Meet Our <span className="text-primary">Expert Trainers</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Our certified professionals are dedicated to helping you achieve your fitness goals
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12">
          {trainers.map((trainer, index) => (
            <TrainerCard key={trainer.id} trainer={trainer} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
