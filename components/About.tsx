'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useInView } from 'react-intersection-observer'

function StatCard({ number, label }: { number: string; label: string }) {
  const { ref, inView } = useInView({ threshold: 0.5 })
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">
        {number}
      </div>
      <p className="text-gray-400">{label}</p>
    </motion.div>
  )
}

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.3 })

  return (
    <section id="about" className="py-20 sm:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            ref={ref}
            className="relative h-96 sm:h-[500px]"
          >
            <Image
              src="/hero-gym.png"
              alt="Elite Fitness facility"
              fill
              className="object-cover rounded-lg"
            />
            <div className="absolute inset-0 border-2 border-primary rounded-lg transform translate-x-4 translate-y-4 -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Why Choose <span className="text-primary">Elite Fitness</span>?
            </h2>
            
            <p className="text-gray-400 text-lg mb-8">
              We&apos;re committed to helping you achieve your fitness goals with premium equipment, expert guidance, and a supportive community. Our state-of-the-art facility combines modern technology with personalized coaching to deliver results.
            </p>

            <ul className="space-y-4 mb-12">
              {[
                'Professional certified trainers',
                'Modern equipment and facilities',
                '24/7 facility access',
                'Personalized training programs',
                'Nutrition guidance included',
              ].map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center text-foreground"
                >
                  <span className="w-2 h-2 bg-primary rounded-full mr-3" />
                  {item}
                </motion.li>
              ))}
            </ul>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <StatCard number="500+" label="Active Members" />
              <StatCard number="10+" label="Expert Trainers" />
              <StatCard number="24/7" label="Open Access" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
