'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useInView } from 'react-intersection-observer'
import { Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'David Miller',
    role: 'Fitness Enthusiast',
    image: '/client-1.png',
    rating: 5,
    text: 'Elite Fitness transformed my body and mindset. The trainers are incredibly knowledgeable and supportive. Highly recommend!',
  },
  {
    id: 2,
    name: 'Emma Rodriguez',
    role: 'Busy Professional',
    image: '/client-2.png',
    rating: 5,
    text: 'Best gym experience ever! The 24/7 access and personalized programs fit perfectly with my schedule.',
  },
  {
    id: 3,
    name: 'James Thompson',
    role: 'Member Since 2023',
    image: '/client-3.png',
    rating: 5,
    text: 'From losing weight to building strength, the team at Elite Fitness guided me every step of the way. Amazing facilities!',
  },
]

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-secondary p-8 rounded-lg hover:bg-card transition-colors duration-300"
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array(testimonial.rating).fill(0).map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-primary text-primary" />
        ))}
      </div>

      {/* Review Text */}
      <p className="text-gray-300 mb-6 leading-relaxed">
        &quot;{testimonial.text}&quot;
      </p>

      {/* User Info */}
      <div className="flex items-center gap-4">
        <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h4 className="text-white font-semibold">{testimonial.name}</h4>
          <p className="text-gray-400 text-sm">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  const { ref, inView } = useInView({ threshold: 0.3 })

  return (
    <section className="py-20 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            What Our <span className="text-primary">Members Say</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real results from real people at Elite Fitness
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
