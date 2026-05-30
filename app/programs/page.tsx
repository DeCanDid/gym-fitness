'use client'

import Navigation from '@/components/Navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Dumbbell, Heart, Zap, Users, Music, Droplets } from 'lucide-react'

export default function ProgramsPage() {
  const programs = [
    {
      id: 1,
      title: 'Weight Training',
      icon: Dumbbell,
      image: '/images/strength-training.png',
      description: 'Build muscle and increase strength with our comprehensive weight training programs.',
      highlights: [
        'Progressive resistance training',
        'Expert form guidance',
        'Customized workout plans',
        'Performance tracking',
        'Nutrition guidance',
      ],
      duration: '12 weeks',
      level: 'All Levels',
    },
    {
      id: 2,
      title: 'Cardio Fitness',
      icon: Heart,
      image: '/images/cardio-class.png',
      description: 'Boost your endurance and cardiovascular health with high-energy cardio sessions.',
      highlights: [
        'HIIT training',
        'Running programs',
        'Elliptical training',
        'Stair climbing',
        'Circuit training',
      ],
      duration: '8 weeks',
      level: 'All Levels',
    },
    {
      id: 3,
      title: 'Yoga & Flexibility',
      icon: Heart,
      image: '/images/yoga-zen.png',
      description: 'Improve flexibility, balance, and mental wellness through yoga and stretching.',
      highlights: [
        'Hatha yoga',
        'Vinyasa flow',
        'Restorative yoga',
        'Meditation sessions',
        'Breathwork training',
      ],
      duration: '10 weeks',
      level: 'All Levels',
    },
    {
      id: 4,
      title: 'Personal Training',
      icon: Users,
      image: '/images/personal-training.png',
      description: 'Get one-on-one coaching with our certified trainers for personalized results.',
      highlights: [
        'Customized programs',
        'Performance assessment',
        'Weekly goal setting',
        'Flexible scheduling',
        'Nutritional support',
      ],
      duration: 'Flexible',
      level: 'All Levels',
    },
    {
      id: 5,
      title: 'CrossFit',
      icon: Zap,
      image: '/images/crossfit-intense.png',
      description: 'High-intensity functional fitness combining weightlifting, cardio, and gymnastics.',
      highlights: [
        'Functional movements',
        'Strength & power',
        'Group training',
        'Competition prep',
        'Community events',
      ],
      duration: '12 weeks',
      level: 'Intermediate+',
    },
    {
      id: 6,
      title: 'Group Fitness Classes',
      icon: Music,
      image: '/images/group-fitness.png',
      description: 'High-energy group classes including cycling, dance, and circuit training.',
      highlights: [
        'Spin classes',
        'Dance cardio',
        'Zumba',
        'Bootcamp training',
        'Group motivation',
      ],
      duration: '8 weeks',
      level: 'All Levels',
    },
    {
      id: 7,
      title: 'Boxing Training',
      icon: Zap,
      image: '/images/boxing-training.png',
      description: 'Learn self-defense while getting an intense full-body workout with boxing.',
      highlights: [
        'Boxing fundamentals',
        'Speed and technique',
        'Bag work',
        'Sparring sessions',
        'Cardio conditioning',
      ],
      duration: '10 weeks',
      level: 'Beginner+',
    },
    {
      id: 8,
      title: 'Aquatic Fitness',
      icon: Droplets,
      image: '/images/pool-aquatics.png',
      description: 'Low-impact water-based training perfect for recovery and joint health.',
      highlights: [
        'Lap swimming',
        'Water aerobics',
        'Aquatic therapy',
        'Float fitness',
        'Swimming lessons',
      ],
      duration: '8 weeks',
      level: 'All Levels',
    },
  ]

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
            Our Programs
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive fitness programs designed to help you achieve your goals, regardless of your current fitness level.
          </p>
        </motion.div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="rounded-2xl overflow-hidden border border-border bg-card hover:border-primary transition-colors group cursor-pointer"
            >
              <div className="h-48 overflow-hidden relative">
                <Image
                  src={program.image}
                  alt={program.title}
                  width={500}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <program.icon className="w-8 h-8 text-primary mb-3" />
                <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{program.description}</p>
                <div className="flex justify-between items-center text-xs text-muted-foreground mb-4">
                  <span>{program.duration}</span>
                  <span>{program.level}</span>
                </div>
                <Link href={`/programs/${program.id}`} className="text-primary font-semibold hover:underline">
                  Learn More →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Detailed Programs */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Program Details
          </h2>

          {programs.slice(0, 4).map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-12 rounded-2xl overflow-hidden border border-border bg-card p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-3xl font-bold mb-4">{program.title}</h3>
                  <p className="text-lg text-muted-foreground mb-6">{program.description}</p>
                  <div className="mb-6">
                    <h4 className="font-bold mb-3">Program Highlights:</h4>
                    <ul className="space-y-2">
                      {program.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-center gap-2 text-muted-foreground">
                          <span className="w-2 h-2 bg-primary rounded-full"></span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href="/membership" className="px-6 py-3 bg-primary text-primary-foreground font-bold rounded-lg hover:opacity-90 transition-opacity inline-block">
                    Join This Program
                  </Link>
                </div>
                <Image
                  src={program.image}
                  alt={program.title}
                  width={500}
                  height={400}
                  className="rounded-xl w-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Why Our Programs Work
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Expert Design', desc: 'Scientifically-backed programs developed by certified trainers' },
            { title: 'Personalization', desc: 'Each program adapts to your fitness level and goals' },
            { title: 'Results Driven', desc: 'Proven track record with 98% member satisfaction' },
            { title: 'Flexibility', desc: 'Multiple class times and formats to fit your schedule' },
            { title: 'Community', desc: 'Support from experienced trainers and fellow members' },
            { title: 'Progress Tracking', desc: 'Detailed metrics and feedback to monitor your growth' },
          ].map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-xl border border-border bg-card text-center"
            >
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.desc}</p>
            </motion.div>
          ))}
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
              Start Your Program Today
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Choose from our comprehensive programs and begin your transformation journey
            </p>
            <Link href="/membership" className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg hover:opacity-90 transition-opacity inline-block">
              View Membership Options
            </Link>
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
