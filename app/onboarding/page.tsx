'use client'

import { motion } from 'framer-motion'
import { Shield, User, Activity, FileText, ArrowRight, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    {
      icon: Shield,
      title: 'KYC Verification',
      description: 'Verify your identity with Aadhaar through DigiLocker',
      href: '/onboarding/kyc',
      color: 'bg-blue-500'
    },
    {
      icon: User,
      title: 'Body Measurements',
      description: 'Enter your physical measurements and fitness stats',
      href: '/onboarding/measurements',
      color: 'bg-primary'
    },
    {
      icon: Activity,
      title: 'Medical Records',
      description: 'Add your medical history and current health status',
      href: '/onboarding/medical',
      color: 'bg-amber-500'
    },
    {
      icon: FileText,
      title: 'Complete Setup',
      description: 'Review and complete your athlete profile',
      href: '/onboarding/complete',
      color: 'bg-purple-500'
    }
  ]

  return (
    <div className="flex-1 px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md mx-auto space-y-8"
      >
        {/* Welcome Section */}
        <div className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-20 h-20 bg-gradient-to-br from-primary to-primary-dark rounded-3xl flex items-center justify-center mx-auto"
          >
            <User className="w-10 h-10 text-white" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="space-y-2"
          >
            <h1 className="text-3xl font-bold text-foreground">Welcome to CoreX</h1>
            <p className="text-muted leading-relaxed">
              Let's set up your athlete profile to get started with AI-powered performance analysis
            </p>
          </motion.div>
        </div>

        {/* Progress Steps */}
        <div className="space-y-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
            >
              <Link href={step.href}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-xl ${step.color}`}>
                      <step.icon className="w-6 h-6 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {index < currentStep && (
                        <CheckCircle className="w-5 h-5 text-primary" />
                      )}
                      <ArrowRight className="w-5 h-5 text-muted" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="bg-primary-50 border border-primary/20 rounded-2xl p-6"
        >
          <div className="flex items-start space-x-3">
            <Shield className="w-5 h-5 text-primary mt-0.5" />
            <div className="space-y-2">
              <h4 className="font-semibold text-primary-dark">Secure & Private</h4>
              <p className="text-sm text-primary-dark/80 leading-relaxed">
                All your personal information is encrypted and stored securely. 
                We follow strict data protection protocols to ensure your privacy.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Quick Start Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="pt-4"
        >
          <Link href="/onboarding/kyc">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/25 transition-all duration-200"
            >
              Start Onboarding
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}
