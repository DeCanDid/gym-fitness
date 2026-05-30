'use client'

import Navigation from '@/components/Navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Mail, MapPin, Award } from 'lucide-react'

export default function TrainersPage() {
  const trainers = [
    {
      id: 1,
      name: 'Marcus Johnson',
      title: 'Head Strength Coach',
      specialization: 'Weight Training & Strength',
      image: '/images/trainer-marcus.png',
      bio: 'Marcus is a certified strength coach with 12+ years of experience. He specializes in progressive resistance training and has helped hundreds of clients build muscle and strength.',
      certifications: ['NASM CPT', 'ISSF Strength Coach', 'Nutrition Specialist'],
      experience: '12+ years',
    },
    {
      id: 2,
      name: 'Sarah Williams',
      title: 'Cardio & HIIT Specialist',
      specialization: 'Cardio Fitness & HIIT',
      image: '/images/trainer-sarah.png',
      bio: 'Sarah is an expert in cardiovascular training and high-intensity interval training. She is passionate about helping clients improve their endurance and overall fitness.',
      certifications: ['NASM CPT', 'ISSA HIIT Specialist', 'ACE Group Fitness'],
      experience: '10+ years',
    },
    {
      id: 3,
      name: 'James Smith',
      title: 'Yoga & Flexibility Coach',
      specialization: 'Yoga, Flexibility & Recovery',
      image: '/images/trainer-james.png',
      bio: 'James brings a holistic approach to fitness. With expertise in yoga and flexibility training, he helps clients improve balance, mobility, and mental wellness.',
      certifications: ['RYT-200 Yoga', 'Flexibility Specialist', 'Wellness Coach'],
      experience: '8+ years',
    },
    {
      id: 4,
      name: 'David Chen',
      title: 'Personal Training Manager',
      specialization: 'Personal Training & Nutrition',
      image: '/images/trainer-expert.png',
      bio: 'David oversees our personal training program and specializes in customized fitness plans. His integrated approach combines training with nutrition for optimal results.',
      certifications: ['NASM CPT', 'Registered Dietitian', 'Sports Nutrition'],
      experience: '15+ years',
    },
    {
      id: 5,
      name: 'Emma Rodriguez',
      title: 'Wellness Coach',
      specialization: 'Holistic Fitness & Wellness',
      image: '/images/trainer-sarah.png',
      bio: 'Emma takes a comprehensive approach to wellness, combining fitness, nutrition, and lifestyle coaching. She helps clients build sustainable healthy habits.',
      certifications: ['NASM CPT', 'Health Coach', 'Nutrition Specialist'],
      experience: '9+ years',
    },
    {
      id: 6,
      name: 'Michael Thompson',
      title: 'CrossFit Coach',
      specialization: 'CrossFit & Functional Fitness',
      image: '/images/trainer-marcus.png',
      bio: 'Michael is a certified CrossFit coach with a passion for functional fitness. He leads our high-intensity training programs and competition preparation.',
      certifications: ['CrossFit Level 2', 'NASM CPT', 'Injury Prevention'],
      experience: '11+ years',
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
            Meet Our Expert Trainers
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our team of 50+ certified trainers are dedicated to your success and transformation
          </p>
        </motion.div>
      </section>

      {/* Trainer Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="rounded-2xl overflow-hidden border border-border bg-card hover:border-primary transition-colors group"
            >
              {/* Image */}
              <div className="h-64 overflow-hidden relative">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-1">{trainer.name}</h3>
                <p className="text-primary font-semibold mb-3">{trainer.title}</p>
                <p className="text-sm text-muted-foreground mb-4">{trainer.bio}</p>

                {/* Specialization */}
                <div className="mb-4 pb-4 border-b border-border">
                  <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Specialization</p>
                  <p className="font-semibold">{trainer.specialization}</p>
                </div>

                {/* Certifications */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Certifications</p>
                  <div className="flex flex-wrap gap-1">
                    {trainer.certifications.map((cert, i) => (
                      <span key={i} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                <Link href="/membership" className="text-primary font-semibold hover:underline">
                  Request This Trainer →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Our Trainers */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-montserrat)' }}>
              Why Choose Our Trainers
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our trainers are not just certified professionals, they are passionate coaches committed to your success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: 'Certified Professionals',
                desc: 'All trainers hold recognized fitness certifications and continuous education credentials',
              },
              {
                icon: Award,
                title: 'Proven Track Record',
                desc: 'Combined experience of 300+ years in fitness coaching and transformation',
              },
              {
                icon: Award,
                title: 'Personalized Approach',
                desc: 'Each trainer customizes programs to match your unique goals and fitness level',
              },
              {
                icon: Award,
                title: 'Passionate & Motivating',
                desc: 'Our trainers are dedicated to inspiring and pushing you beyond your limits',
              },
              {
                icon: Award,
                title: 'Continuous Learning',
                desc: 'Always staying updated with latest training methodologies and science',
              },
              {
                icon: Award,
                title: 'Community Builders',
                desc: 'Create supportive environments where members feel valued and motivated',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-xl border border-border bg-card text-center"
              >
                <item.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Packages */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Personal Training Packages
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: 'Starter',
              sessions: '4 sessions',
              price: '₦45,000',
              features: ['1-on-1 coaching', 'Fitness assessment', 'Workout plan', 'Email support'],
            },
            {
              name: 'Professional',
              sessions: '12 sessions',
              price: '₦120,000',
              features: ['1-on-1 coaching', 'Nutrition guidance', 'Progress tracking', 'Priority booking', 'Phone support'],
              popular: true,
            },
            {
              name: 'Premium',
              sessions: '24 sessions',
              price: '₦220,000',
              features: ['1-on-1 coaching', 'Nutrition coaching', 'Video form checks', 'Monthly reviews', '24/7 support'],
            },
          ].map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-2xl p-8 border ${
                pkg.popular
                  ? 'border-primary bg-primary/10 relative scale-105'
                  : 'border-border bg-card'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
              <p className="text-primary text-3xl font-bold mb-6">{pkg.price}</p>
              <p className="text-muted-foreground mb-6">{pkg.sessions}</p>
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/membership" className="w-full px-6 py-3 bg-primary text-primary-foreground font-bold rounded-lg hover:opacity-90 transition-opacity text-center block">
                Get Started
              </Link>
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
              Get Personal Training Today
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Our trainers are ready to help you achieve your fitness goals
            </p>
            <Link href="/membership" className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg hover:opacity-90 transition-opacity inline-block">
              Join Now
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
