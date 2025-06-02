import React from 'react'
import { motion } from 'framer-motion'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import {
  GlobeIcon,
  RocketIcon,
  BrainCircuitIcon,
  BuildingIcon,
  ArrowRightIcon,
  CheckIcon,
  MapPinIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'

// Animation variants
const fadeInUp = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
  },
  transition: {
    duration: 0.5,
  },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
}

// Add buttonVariants for animation
const buttonVariants = {
  initial: {
    scale: 1,
  },
  hover: {
    scale: 1.05,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10
    }
  },
  tap: {
    scale: 0.95,
  }
};

// Add pulse animation for the button
const pulseVariants = {
  initial: {
    boxShadow: "0 0 0 0 rgba(234, 58, 112, 0.7)",
  },
  animate: {
    boxShadow: [
      "0 0 0 0 rgba(234, 58, 112, 0.7)",
      "0 0 0 10px rgba(234, 58, 112, 0)",
    ],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export function AboutUs() {
  // Update locations array
  const locations = [
    {
      city: 'Breda',
      country: 'Netherlands',
      flag: '🇳🇱',
      address: 'Laanzichtweg 60B, 4847 SJ'
    },
    {
      city: 'Thub',
      country: 'India',
      flag: '🇮🇳',
      address: 'T-Hub, Hyderabad'
    }
  ]

  // Company features
  const features = [
    {
      icon: RocketIcon,
      title: 'Digital-First Experience',
      description: 'Fully remote onboarding and document processing that saves time and eliminates paperwork.',
    },
    {
      icon: BrainCircuitIcon,
      title: 'AI Automation',
      description: 'Smart assistants to draft proposals, track compliance, and analyze legal documents automatically.',
    },
    {
      icon: GlobeIcon,
      title: 'Global Reach, Local Expertise',
      description: 'Country-specific expertise and solutions, supported by regional experts who understand local nuances.',
    },
    {
      icon: BuildingIcon,
      title: 'Start-to-Scale Support',
      description: 'Flexible solutions that grow with your business, from solo founders to multinational teams.',
    }
  ]

  return (
    <div className="min-h-screen bg-[#0F0B1F]">
      <Header />
      
      {/* Hero Section */}
      <motion.section
        className="relative py-20 overflow-hidden"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B1537] to-[#0F0B1F]"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-1/2 h-1/2 bg-[#EA3A70]/10 rounded-full blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-1/2 h-1/2 bg-[#4A2D80]/10 rounded-full blur-[100px] animate-pulse delay-700"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div className="text-center max-w-3xl mx-auto" variants={fadeInUp}>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Empowering European Business Formation and Management
            </h1>
            <p className="text-xl text-gray-300">
              We simplify business setup and management in Europe through our integrated platform designed for entrepreneurs and businesses worldwide.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Mission Section */}
      <motion.section
        className="py-20 relative"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeInUp}>
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-1.2.1&auto=format&fit=crop&w=2070&q=80"
                  alt="Modern Office Building"
                  className="w-full h-[400px] object-cover rounded-2xl transform hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0B1F] via-transparent to-transparent"></div>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl font-bold text-white mb-6">
                Our Mission
              </h2>
              <p className="text-gray-300 mb-6">
                House of Companies is dedicated to removing barriers to European business entry. We provide AI-powered tools, real-time compliance tracking, and expert-guided workflows that simplify everything from company formation to ongoing management.
              </p>
              <div className="space-y-4">
                {[
                  'Simplify European business formation',
                  'Automate compliance and documentation',
                  'Provide real-time business insights',
                  'Support sustainable growth in Europe',
                ].map((item, index) => (
                  <div key={index} className="flex items-center">
                    <CheckIcon className="h-5 w-5 text-[#EA3A70] mr-3" />
                    <span className="text-white">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        className="py-20 bg-[#1B1537]"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" variants={fadeInUp}>
            <h2 className="text-3xl font-bold text-white mb-4">
              Why Choose Us?
            </h2>
            <p className="text-xl text-gray-300">
              Innovative solutions for modern entrepreneurs
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-[#1B1537]/50 backdrop-blur-sm rounded-xl p-6 border border-[#2D2755]"
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 rounded-full bg-[#EA3A70]/10 mr-3">
                    <feature.icon className="h-6 w-6 text-[#EA3A70]" />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-gray-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Global Presence */}
      <motion.section
        className="py-20"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" variants={fadeInUp}>
            <h2 className="text-3xl font-bold text-white mb-4">
              Our Locations
            </h2>
            <p className="text-xl text-gray-300">
              Operating across strategic business hubs
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {locations.map((location, index) => (
              <motion.div
                key={index}
                className="bg-[#1B1537]/50 backdrop-blur-sm rounded-xl p-6 border border-[#2D2755]"
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center mb-4">
                  <MapPinIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                  <span className="text-2xl mr-2">{location.flag}</span>
                  <h3 className="text-xl font-bold text-white">
                    {location.city}
                  </h3>
                </div>
                <p className="text-gray-300 mb-2">{location.country}</p>
                <p className="text-sm text-gray-400">{location.address}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="py-20 bg-[#1B1537]"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="bg-gradient-to-r from-[#EA3A70]/20 to-[#4A2D80]/20 rounded-2xl p-12 text-center backdrop-blur-sm border border-[#2D2755]"
            variants={fadeInUp}
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Start Your European Business Journey
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Whether you're launching your first European company or managing multiple entities, 
              House of Companies is your strategic partner in successful expansion.
            </p>
            <motion.a
              href="https://clientdashboard-hoc.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-all duration-300 font-medium"
              variants={buttonVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
            >
              <motion.span
                className="absolute inset-0 rounded-lg"
                variants={pulseVariants}
                initial="initial"
                animate="animate"
              />
              <span className="relative flex items-center">
                Start For Free
                <ArrowRightIcon className="h-5 w-5 ml-2" />
              </span>
            </motion.a>
          </motion.div>
        </div>
      </motion.section>

      <Footer />
    </div>
  )
}