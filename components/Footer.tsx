'use client'

import { motion } from 'framer-motion'
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Company: ['About Us', 'Our Trainers', 'Careers', 'Blog'],
    Services: ['Membership Plans', 'Personal Training', 'Group Classes', 'Nutrition'],
    Support: ['FAQ', 'Contact Us', 'Terms & Conditions', 'Privacy Policy'],
  }

  return (
    <footer className="bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-1"
          >
            <h3 className="text-2xl font-bold text-primary mb-4">ELITE</h3>
            <p className="text-gray-400 text-sm">
              Transform your body, elevate your lifestyle with Elite Fitness.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="p-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>

          {/* Links */}
          {Object.entries(footerLinks).map((category, idx) => (
            <motion.div
              key={category[0]}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (idx + 1) * 0.1 }}
            >
              <h4 className="text-white font-semibold mb-4">{category[0]}</h4>
              <ul className="space-y-2">
                {category[1].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-300 text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-border mb-8" />

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row justify-between items-center text-gray-400 text-sm"
        >
          <p>&copy; {currentYear} Elite Fitness. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
