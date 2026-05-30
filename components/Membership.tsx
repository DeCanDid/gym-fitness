'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Check } from 'lucide-react'

const plans = [
  {
    id: 1,
    name: 'Basic',
    price: '29',
    description: 'Perfect for getting started',
    features: [
      'Gym access during business hours',
      'Access to gym equipment',
      'Monthly fitness assessment',
      'Community member benefits',
    ],
    highlighted: false,
  },
  {
    id: 2,
    name: 'Standard',
    price: '59',
    description: 'Most popular choice',
    features: [
      'Unlimited gym access 24/7',
      'All Basic plan features',
      'Monthly group classes included',
      'Personalized workout plan',
      'Nutrition guidance',
      'Priority customer support',
    ],
    highlighted: true,
  },
  {
    id: 3,
    name: 'Premium',
    price: '99',
    description: 'Complete fitness experience',
    features: [
      'All Standard plan features',
      'Personal training sessions (2x/week)',
      'Advanced nutrition plan',
      'Performance testing quarterly',
      'Exclusive member events',
      'Priority trainer availability',
      'Recovery equipment access',
    ],
    highlighted: false,
  },
]

function PricingCard({ plan, index }: { plan: typeof plans[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative rounded-lg p-8 transition-all duration-300 ${
        plan.highlighted
          ? 'bg-primary text-primary-foreground border-2 border-primary scale-105 shadow-2xl'
          : 'bg-card text-foreground border-2 border-border hover:border-primary'
      }`}
    >
      {plan.highlighted && (
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <span className="bg-destructive text-white px-4 py-1 rounded-full text-sm font-bold">
            Most Popular
          </span>
        </div>
      )}

      <div className="mb-8">
        <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
        <p className={plan.highlighted ? 'text-primary-foreground/80' : 'text-gray-400'}>
          {plan.description}
        </p>
      </div>

      <div className="mb-8">
        <span className="text-5xl font-bold">${plan.price}</span>
        <span className={plan.highlighted ? 'text-primary-foreground/80' : 'text-gray-400'}>
          /month
        </span>
      </div>

      <button
        className={`w-full py-3 rounded-lg font-bold mb-8 transition-all duration-300 ${
          plan.highlighted
            ? 'bg-primary-foreground text-primary hover:opacity-90'
            : 'bg-primary text-primary-foreground hover:opacity-90'
        }`}
      >
        Get Started
      </button>

      <div className="space-y-4">
        {plan.features.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: index * 0.1 + idx * 0.05 }}
            className="flex items-start gap-3"
          >
            <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <span className="text-sm">{feature}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default function Membership() {
  const { ref, inView } = useInView({ threshold: 0.3 })

  return (
    <section id="membership" className="py-20 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Membership <span className="text-primary">Plans</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Choose the perfect plan for your fitness journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <PricingCard key={plan.id} plan={plan} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
