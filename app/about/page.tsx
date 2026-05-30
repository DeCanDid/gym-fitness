'use client'

import Navigation from '@/components/Navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { CheckCircle, Award, Target } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Mission',
      description: 'To empower individuals to achieve their fitness goals and transform their lives through expert guidance, state-of-the-art facilities, and a supportive community.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in equipment, training, and customer service to ensure every member gets the best fitness experience possible.',
    },
    {
      icon: CheckCircle,
      title: 'Commitment',
      description: 'Our team is committed to your success with personalized programs, continuous support, and proven methodologies that deliver real results.',
    },
  ]

  const achievements = [
    { year: '2009', title: 'Founded Elite Fitness', desc: 'Started with a vision to revolutionize fitness in Nigeria' },
    { year: '2013', title: '1,000 Members Milestone', desc: 'Expanded to multiple locations with growing success' },
    { year: '2018', title: 'State-of-the-Art Facility', desc: 'Opened our premium fitness center with latest equipment' },
    { year: '2024', title: '5,000+ Active Members', desc: 'Became the leading fitness center in the region' },
  ]

  return (
    <main className="bg-background text-foreground">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl lg:text-6xl font-bold mb-6" style={{ fontFamily: 'var(--font-montserrat)' }}>
            About Elite Fitness
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your journey to excellence starts here. We are dedicated to transforming lives through fitness, community, and expert guidance.
          </p>
        </motion.div>
      </section>

      {/* Main Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Image
              src="/images/gym-main.png"
              alt="Elite Fitness Facility"
              width={600}
              height={500}
              className="rounded-2xl shadow-2xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'var(--font-montserrat)' }}>
              Our Story
            </h2>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              Elite Fitness was founded in 2009 with a simple yet powerful vision: to create a fitness center where everyone, regardless of their background or fitness level, could achieve their health goals.
            </p>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              What started as a small facility with a handful of equipment has grown into a state-of-the-art fitness center with comprehensive facilities, over 50 certified trainers, and 5,000+ active members.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Today, we continue our mission of transforming lives through fitness, combining cutting-edge technology with expert guidance and a supportive community that motivates and inspires.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-montserrat)' }}>
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-xl border border-border bg-card"
              >
                <value.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Our Journey
          </h2>
          <p className="text-lg text-muted-foreground">
            Key milestones in our growth and evolution
          </p>
        </motion.div>

        <div className="space-y-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex gap-8 items-start border-l-4 border-primary pl-8 py-4"
            >
              <div className="flex-shrink-0">
                <div className="text-3xl font-bold text-primary">{achievement.year}</div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">{achievement.title}</h3>
                <p className="text-lg text-muted-foreground">{achievement.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-montserrat)' }}>
              What Makes Us Different
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Advanced Technology',
                items: [
                  'Latest fitness equipment',
                  'Performance tracking systems',
                  'Virtual training options',
                  'Mobile app integration',
                ],
              },
              {
                title: 'Expert Team',
                items: [
                  '50+ certified trainers',
                  'Nutrition specialists',
                  'Physical therapists',
                  'Wellness coaches',
                ],
              },
              {
                title: 'Member Success',
                items: [
                  '98% success rate',
                  'Personalized programs',
                  'Continuous support',
                  'Community events',
                ],
              },
              {
                title: 'Premium Facilities',
                items: [
                  'Modern equipment',
                  'Sauna and spa',
                  'Meditation room',
                  'Luxury lounge',
                ],
              },
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-xl border border-border bg-card"
              >
                <h3 className="text-2xl font-bold mb-6">{category.title}</h3>
                <ul className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Join Our Community Today
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience the Elite Fitness difference and start your transformation journey
          </p>
          <Link href="/membership" className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg hover:opacity-90 transition-opacity inline-block">
            Get Started Now
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Elite Fitness. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
