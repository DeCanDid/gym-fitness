'use client'

import Navigation from '@/components/Navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { CheckCircle, ArrowRight } from 'lucide-react'

export default function MembershipPage() {
  const plans = [
    {
      name: 'Basic',
      price: '₦45,000',
      period: '/month',
      description: 'Perfect for getting started with your fitness journey',
      features: [
        'Access to gym facilities',
        'All cardio equipment',
        'Free group classes (limited)',
        'Locker room access',
        'Mobile app access',
      ],
      cta: 'Start Now',
      popular: false,
    },
    {
      name: 'Standard',
      price: '₦92,000',
      period: '/month',
      description: 'Most popular choice for serious fitness enthusiasts',
      features: [
        'Full gym access 24/7',
        'All equipment & classes',
        'Unlimited group classes',
        'Sauna & spa access',
        'Personal fitness assessment',
        'Monthly progress tracking',
        'Priority customer support',
        'Mobile app premium features',
      ],
      cta: 'Join Now',
      popular: true,
    },
    {
      name: 'Premium',
      price: '₦155,000',
      period: '/month',
      description: 'Ultimate experience with personalized coaching',
      features: [
        'Full gym access 24/7',
        'All equipment & classes',
        'Unlimited group classes',
        'All premium amenities',
        '4 personal training sessions',
        'Nutrition consultation',
        'Weekly progress calls',
        'Dedicated trainer support',
        'Priority booking',
        'Guest passes (2/month)',
        'VIP lounge access',
      ],
      cta: 'Get Premium',
      popular: false,
    },
  ]

  const addOns = [
    { name: 'Personal Training Session', price: '₦15,000' },
    { name: 'Nutrition Coaching', price: '₦12,000' },
    { name: 'Group Class Bundle (20)', price: '₦35,000' },
    { name: 'Sauna & Spa Pass', price: '₦8,000' },
    { name: 'Guest Pass (per visit)', price: '₦5,000' },
    { name: 'Locker Rental', price: '₦3,000' },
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
            Membership Plans
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose the perfect membership plan that fits your fitness goals and lifestyle
          </p>
        </motion.div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-2xl overflow-hidden border transition-all ${
                plan.popular
                  ? 'border-primary bg-primary/5 relative scale-105 shadow-xl'
                  : 'border-border bg-card'
              }`}
            >
              {plan.popular && (
                <div className="bg-primary text-primary-foreground px-4 py-2 text-center text-sm font-bold">
                  MOST POPULAR
                </div>
              )}

              <div className="p-8">
                <h3 className="text-3xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground mb-6 text-sm">{plan.description}</p>

                <div className="mb-8">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>

                <button className={`w-full py-3 rounded-lg font-bold mb-8 transition-colors ${
                  plan.popular
                    ? 'bg-primary text-primary-foreground hover:opacity-90'
                    : 'border border-primary text-primary hover:bg-primary hover:text-primary-foreground'
                }`}>
                  {plan.cta}
                </button>

                <div className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-montserrat)' }}>
              What's Included in Each Plan
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Facilities',
                items: [
                  'State-of-the-art equipment',
                  'Full gym access',
                  'Sauna & spa',
                  'Meditation room',
                  'Locker facilities',
                ],
              },
              {
                title: 'Classes & Training',
                items: [
                  'Group fitness classes',
                  'Yoga & flexibility',
                  'HIIT training',
                  'Personal training options',
                  'Online training access',
                ],
              },
              {
                title: 'Support & Services',
                items: [
                  'Fitness assessment',
                  'Nutrition guidance',
                  'Mobile app access',
                  'Progress tracking',
                  'Customer support',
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
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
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

      {/* Add-Ons */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Premium Add-Ons
          </h2>
          <p className="text-lg text-muted-foreground">
            Customize your membership with these additional services
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {addOns.map((addon, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="p-6 rounded-xl border border-border bg-card flex justify-between items-center"
            >
              <h4 className="font-bold">{addon.name}</h4>
              <span className="text-primary font-bold">{addon.price}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-montserrat)' }}>
              Member Benefits
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Flexible Plans', desc: 'Month-to-month, 3-month, or annual memberships' },
              { title: 'No Hidden Fees', desc: 'Transparent pricing with no surprises' },
              { title: 'Free Trial', desc: 'Try our facility with a 3-day free pass' },
              { title: 'Cancel Anytime', desc: 'No long-term contracts or penalties' },
              { title: 'Referral Rewards', desc: 'Earn credits by referring friends' },
              { title: 'Member Events', desc: 'Exclusive access to community events' },
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-xl border border-border bg-card"
              >
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Showcase */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Image
              src="/images/vip-membership.png"
              alt="Premium Membership Benefits"
              width={500}
              height={400}
              className="rounded-2xl w-full"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'var(--font-montserrat)' }}>
              Join Elite Fitness Today
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Become part of a thriving community of fitness enthusiasts and achieve your goals with our comprehensive membership plans. Whether you're just starting or are an experienced fitness enthusiast, we have the perfect plan for you.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2">
                Sign Up Now <ArrowRight size={20} />
              </button>
              <button className="px-8 py-4 border border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors">
                Schedule Tour
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-montserrat)' }}>
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                q: 'Can I cancel my membership anytime?',
                a: 'Yes, you can cancel your membership anytime without penalties or hidden fees. We believe in flexibility for our members.',
              },
              {
                q: 'Do you offer group classes?',
                a: 'Absolutely! All our membership plans include access to various group fitness classes including yoga, HIIT, cardio, and more.',
              },
              {
                q: 'Is there a free trial?',
                a: 'Yes, we offer a 3-day free trial pass so you can experience our facility and meet our trainers before committing.',
              },
              {
                q: 'Can I upgrade or downgrade my plan?',
                a: 'Certainly! You can change your membership plan at any time. Any adjustments will be reflected in your next billing cycle.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-xl border border-border bg-card"
              >
                <h3 className="text-lg font-bold mb-3">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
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
            Ready to Transform Your Life?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of members who have achieved their fitness goals at Elite Fitness
          </p>
          <button className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg hover:opacity-90 transition-opacity inline-block">
            Start Your Journey Today
          </button>
        </motion.div>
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
