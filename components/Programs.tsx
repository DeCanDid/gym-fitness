'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useInView } from 'react-intersection-observer'
import { Dumbbell, Zap, Wind, Activity, Flame, Users } from 'lucide-react'

const programs = [
  {
    id: 1,
    title: 'Weight Training',
    description: 'Build strength and muscle with expert guidance using state-of-the-art equipment.',
    image: '/weight-training.png',
    icon: Dumbbell,
  },
  {
    id: 2,
    title: 'Cardio Fitness',
    description: 'High-intensity cardiovascular workouts to boost endurance and burn calories efficiently.',
    image: '/cardio-fitness.png',
    icon: Zap,
  },
  {
    id: 3,
    title: 'Yoga Sessions',
    description: 'Improve flexibility, balance, and mental clarity with our guided yoga classes.',
    image: '/yoga-sessions.png',
    icon: Wind,
  },
  {
    id: 4,
    title: 'Personal Training',
    description: 'One-on-one coaching tailored to your specific fitness goals and needs.',
    image: '/weight-training.png',
    icon: Activity,
  },
  {
    id: 5,
    title: 'CrossFit',
    description: 'Functional fitness combining weightlifting, gymnastics, and metabolic conditioning.',
    image: '/cardio-fitness.png',
    icon: Flame,
  },
  {
    id: 6,
    title: 'Group Classes',
    description: 'Energetic group fitness classes designed to keep you motivated and engaged.',
    image: '/yoga-sessions.png',
    icon: Users,
  },
]

function ProgramCard({ program, index }: { program: typeof programs[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.3 })
  const Icon = program.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-lg bg-card hover:bg-secondary transition-colors duration-300 h-full"
    >
      {/* Background Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={program.image}
          alt={program.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-primary/20 rounded-lg">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-xl font-bold text-white">{program.title}</h3>
        </div>
        <p className="text-gray-400 text-sm mb-6">{program.description}</p>
        <motion.button
          whileHover={{ x: 5 }}
          className="text-primary font-semibold text-sm flex items-center gap-2"
        >
          Learn More →
        </motion.button>
      </div>
    </motion.div>
  )
}

export default function Programs() {
  const { ref, inView } = useInView({ threshold: 0.3 })

  return (
    <section id="programs" className="py-20 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Our <span className="text-primary">Fitness Programs</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore our diverse range of training programs designed to help you reach your fitness goals
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, index) => (
            <ProgramCard key={program.id} program={program} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
